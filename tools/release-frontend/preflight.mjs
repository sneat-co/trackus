import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repository = 'sneat-co/trackus';
const contract = '@sneat/extension-trackus-contract';
const runtime = '@sneat/extension-trackus';
const stableVersion = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

export function validateRequest(request) {
  if (request.repository !== repository || request.ref !== 'refs/heads/main') {
    throw new Error(
      'Release must run from the canonical repository main workflow',
    );
  }
  if (
    typeof request.source !== 'string' ||
    request.source.length !== 40 ||
    !/^[0-9a-f]{40}$/.test(request.source)
  ) {
    throw new Error('source_ref must be a full lowercase commit SHA');
  }
  if (request.package !== 'runtime')
    throw new Error('Only the runtime package is supported');
  for (const field of ['version', 'contractVersion']) {
    const value = request[field];
    if (
      typeof value !== 'string' ||
      value !== value.trim() ||
      !stableVersion.test(value) ||
      !value.split('.').every((part) => Number.isSafeInteger(Number(part)))
    ) {
      throw new Error(`${field} must be an explicit stable version`);
    }
  }
  return request;
}

export function validateSource(request, { head, main, workflow, runs }) {
  validateRequest(request);
  if (
    head !== request.source ||
    main !== request.source ||
    workflow !== request.source
  ) {
    throw new Error(
      'Release source must equal checked HEAD, current remote main and workflow SHA',
    );
  }
  const run = runs?.workflow_runs?.find(
    (run) =>
      Number.isSafeInteger(run.id) &&
      run.id > 0 &&
      run.name === 'CI' &&
      [
        '.github/workflows/ci.yml',
        '.github/workflows/ci.yml@refs/heads/main',
      ].includes(run.path) &&
      run.event === 'push' &&
      run.head_branch === 'main' &&
      run.head_sha === request.source &&
      run.status === 'completed' &&
      run.conclusion === 'success' &&
      run.repository?.full_name === repository &&
      run.head_repository?.full_name === repository,
  );
  if (!run)
    throw new Error(
      'Source requires successful exact same-repository main push CI',
    );
  return {
    source: request.source,
    version: request.version,
    contract_version: request.contractVersion,
    ci_run_id: String(run.id),
  };
}

export function validatePackages(
  request,
  sourcePackage,
  frontendPackage,
  builtPackage,
) {
  validateRequest(request);
  for (const manifest of [
    sourcePackage,
    ...(builtPackage !== undefined ? [builtPackage] : []),
  ]) {
    if (
      manifest?.name !== runtime ||
      manifest.version !== request.version ||
      manifest.private === true ||
      manifest.publishConfig?.access !== 'public'
    ) {
      throw new Error(
        'Runtime package name/version/public access does not match the release request',
      );
    }
    if (
      manifest.peerDependencies?.[contract] !== `^${request.contractVersion}`
    ) {
      throw new Error(
        'Runtime contract peer must match the expected published contract caret version',
      );
    }
  }
  if (frontendPackage?.dependencies?.[contract] !== request.contractVersion) {
    throw new Error(
      'Frontend must pin the exact expected published contract version',
    );
  }
}

export function verifyRelease(
  request,
  {
    execute = (command, args) =>
      execFileSync(command, args, { cwd: root, encoding: 'utf8', timeout: 30_000 }).trim(),
    readJson = (path) => JSON.parse(readFileSync(resolve(root, path), 'utf8')),
    workflow,
    built = false,
  } = {},
) {
  validateRequest(request); // Reject unsafe inputs before any external command.
  execute('git', ['fetch', '--no-tags', 'origin', 'main']);
  const head = execute('git', ['rev-parse', 'HEAD']);
  const main = execute('git', ['rev-parse', 'FETCH_HEAD']);
  const sourcePackage = readJson(
    'frontend/libs/extensions/trackus/runtime/package.json',
  );
  const frontendPackage = readJson('frontend/package.json');
  validatePackages(
    request,
    sourcePackage,
    frontendPackage,
    built
      ? readJson('frontend/dist/libs/extensions/trackus/runtime/package.json')
      : undefined,
  );
  if (built) {
    if (head !== request.source || main !== request.source)
      throw new Error('Checked release source moved before publication');
    const installed = readJson(
      'frontend/node_modules/@sneat/extension-trackus-contract/package.json',
    );
    if (
      installed.name !== contract ||
      installed.version !== request.contractVersion
    ) {
      throw new Error(
        'Installed contract does not match the expected registry version',
      );
    }
    return {
      source: request.source,
      version: request.version,
      contract_version: request.contractVersion,
    };
  }
  const runs = JSON.parse(
    execute('gh', [
      'api',
      '--method',
      'GET',
      `repos/${repository}/actions/workflows/ci.yml/runs`,
      '-f',
      'branch=main',
      '-f',
      'event=push',
      '-f',
      'status=success',
      '-f',
      `head_sha=${request.source}`,
      '-f',
      'per_page=100',
    ]),
  );
  return validateSource(request, { head, main, workflow, runs });
}

function cli() {
  const built = process.argv[2] === 'verify-built';
  if (!built && process.argv[2] !== 'verify-source')
    throw new Error('Use verify-source or verify-built');
  const values = built
    ? process.argv.slice(3)
    : [
        process.env.SOURCE_SHA,
        process.env.EXPECTED_VERSION,
        process.env.EXPECTED_CONTRACT_VERSION,
      ];
  if (built && values.length !== 3)
    throw new Error(
      'verify-built requires source, version and contract version',
    );
  const request = {
    repository: process.env.GITHUB_REPOSITORY,
    ref: process.env.GITHUB_REF,
    package: built ? 'runtime' : process.env.RELEASE_PACKAGE,
    source: values[0],
    version: values[1],
    contractVersion: values[2],
  };
  const result = verifyRelease(request, {
    workflow: process.env.WORKFLOW_SHA,
    built,
  });
  if (!built && process.env.GITHUB_OUTPUT) {
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      Object.entries(result)
        .map(([key, value]) => `${key}=${value}\n`)
        .join(''),
    );
  }
  console.log(JSON.stringify(result));
}

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
) {
  try {
    cli();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
