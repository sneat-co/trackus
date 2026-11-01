import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  validatePackages,
  validateRequest,
  validateSource,
  verifyRelease,
} from './preflight.mjs';

const sha = 'a'.repeat(40);
const other = 'b'.repeat(40);
const request = {
  repository: 'sneat-co/trackus',
  ref: 'refs/heads/main',
  package: 'runtime',
  source: sha,
  version: '0.3.0',
  contractVersion: '0.2.0',
};
const manifest = {
  name: '@sneat/extension-trackus',
  version: '0.3.0',
  publishConfig: { access: 'public' },
  peerDependencies: { '@sneat/extension-trackus-contract': '^0.2.0' },
};
const frontend = {
  dependencies: { '@sneat/extension-trackus-contract': '0.2.0' },
};
const run = {
  id: 123,
  name: 'CI',
  path: '.github/workflows/ci.yml',
  event: 'push',
  head_branch: 'main',
  head_sha: sha,
  status: 'completed',
  conclusion: 'success',
  repository: { full_name: request.repository },
  head_repository: { full_name: request.repository },
};
const authority = {
  head: sha,
  main: sha,
  workflow: sha,
  runs: { workflow_runs: [run] },
};

function fixture({ main = sha, built = manifest, installed = '0.2.0' } = {}) {
  const calls = [];
  return {
    calls,
    workflow: sha,
    execute(command, args) {
      calls.push([command, args]);
      if (command === 'gh') return JSON.stringify(authority.runs);
      if (args[0] === 'fetch') return '';
      return args[1] === 'HEAD' ? sha : main;
    },
    readJson(path) {
      if (path.includes('/node_modules/'))
        return {
          name: '@sneat/extension-trackus-contract',
          version: installed,
        };
      if (path.includes('/dist/')) return built;
      return path === 'frontend/package.json' ? frontend : manifest;
    },
  };
}

test('accepts only the exact checked current-main source with successful same-repository CI', () => {
  assert.deepEqual(validateSource(request, authority), {
    source: sha,
    version: '0.3.0',
    contract_version: '0.2.0',
    ci_run_id: '123',
  });
});

for (const field of ['head', 'main', 'workflow']) {
  test(`rejects mismatched ${field}, including older or moving main`, () => {
    assert.throws(
      () => validateSource(request, { ...authority, [field]: other }),
      /must equal/,
    );
  });
}

for (const bad of [
  { source: 'main' },
  { source: 'A'.repeat(40) },
  { source: sha + '\n' },
  { source: '$(touch /tmp/not-run)' },
  { repository: 'foreign/trackus' },
  { ref: 'refs/heads/release' },
  { package: 'runtime; echo unsafe' },
  { version: '0.3.0-rc.0' },
  { version: '0.3.0\n' },
  { version: '0.3.0; false' },
  { version: '00.3.0' },
  { contractVersion: 'file:local.tgz' },
  { contractVersion: undefined },
]) {
  test(`rejects unsafe or unsupported request ${JSON.stringify(bad)}`, () => {
    const seam = fixture();
    assert.throws(() => verifyRelease({ ...request, ...bad }, seam));
    assert.equal(
      seam.calls.length,
      0,
      'unsafe inputs must fail before any subprocess',
    );
  });
}

for (const bad of [
  { conclusion: 'failure' },
  { status: 'in_progress' },
  { event: 'pull_request' },
  { head_branch: 'feature' },
  { head_sha: other },
  { name: 'Other CI' },
  { path: '.github/workflows/other.yml' },
  { repository: { full_name: 'foreign/trackus' } },
  { head_repository: { full_name: 'foreign/trackus' } },
  { id: 0 },
]) {
  test(`rejects an unchecked or unsuccessful CI identity ${JSON.stringify(bad)}`, () => {
    assert.throws(
      () =>
        validateSource(request, {
          ...authority,
          runs: { workflow_runs: [{ ...run, ...bad }] },
        }),
      /requires successful/,
    );
  });
}

test('rejects missing exact source CI, including a green run for another SHA', () => {
  assert.throws(
    () =>
      validateSource(request, { ...authority, runs: { workflow_runs: [] } }),
    /requires successful/,
  );
});

test('binds runtime identity, exact version, public access, contract caret and exact dependency pin', () => {
  assert.doesNotThrow(() =>
    validatePackages(request, manifest, frontend, manifest),
  );
  assert.throws(() => validatePackages(request, manifest, frontend, null));
  for (const bad of [
    { name: 'other' },
    { version: '0.2.0' },
    { private: true },
    { publishConfig: {} },
    { peerDependencies: { '@sneat/extension-trackus-contract': '^0.1.2' } },
  ]) {
    assert.throws(() =>
      validatePackages(request, { ...manifest, ...bad }, frontend),
    );
    assert.throws(() =>
      validatePackages(request, manifest, frontend, { ...manifest, ...bad }),
    );
  }
  for (const version of ['^0.2.0', '0.1.2', 'file:local.tgz', 'workspace:*']) {
    assert.throws(
      () =>
        validatePackages(request, manifest, {
          dependencies: { '@sneat/extension-trackus-contract': version },
        }),
      /exact expected/,
    );
  }
});

test('uses a fixed GitHub workflow endpoint with safe structured query arguments', () => {
  const seam = fixture();
  assert.equal(verifyRelease(request, seam).source, sha);
  assert.deepEqual(seam.calls, [
    ['git', ['fetch', '--no-tags', 'origin', 'main']],
    ['git', ['rev-parse', 'HEAD']],
    ['git', ['rev-parse', 'FETCH_HEAD']],
    [
      'gh',
      [
        'api',
        '--method',
        'GET',
        'repos/sneat-co/trackus/actions/workflows/ci.yml/runs',
        '-f',
        'branch=main',
        '-f',
        'event=push',
        '-f',
        'status=success',
        '-f',
        `head_sha=${sha}`,
        '-f',
        'per_page=100',
      ],
    ],
  ]);
});

test('checks built and installed identities and fails if remote main moved before publication', () => {
  assert.equal(
    verifyRelease(request, { ...fixture(), built: true }).source,
    sha,
  );
  assert.throws(
    () => verifyRelease(request, { ...fixture({ main: other }), built: true }),
    /moved/,
  );
  assert.throws(
    () =>
      verifyRelease(request, {
        ...fixture({ built: { ...manifest, version: '0.2.0' } }),
        built: true,
      }),
    /name\/version/,
  );
  assert.throws(
    () =>
      verifyRelease(request, {
        ...fixture({ installed: '0.1.2' }),
        built: true,
      }),
    /Installed contract/,
  );
});

function assertWrapper(text) {
  assert.match(text, /preflight:\n    if: github\.ref == 'refs\/heads\/main'/);
  assert.match(text, /ref: \$\{\{ github\.workflow_sha \}\}/);
  assert.match(text, /publish:\n    needs: preflight/);
  assert.match(text, /ref: \$\{\{ needs\.preflight\.outputs\.source \}\}/);
  assert.match(
    text,
    /run: node tools\/release-frontend\/preflight\.mjs verify-source/,
  );
  assert.match(
    text,
    /pnpm nx build ext-trackus-runtime\n        node .*preflight\.mjs verify-built \$\{\{ needs\.preflight\.outputs\.source \}\} \$\{\{ needs\.preflight\.outputs\.version \}\} \$\{\{ needs\.preflight\.outputs\.contract_version \}\}/,
  );
  assert.match(text, /dry_run:[\s\S]*?type: boolean\n        default: true/);
  assert.match(
    text,
    /publish-command: pnpm nx release publish --projects=ext-trackus-runtime\$\{\{ inputs\.dry_run && ' --dry-run' \|\| '' \}\}/,
  );
  const publish = text.slice(text.indexOf('\n  publish:'));
  assert.doesNotMatch(
    publish,
    /inputs\.(source_ref|expected_version|expected_contract_version|package)/,
  );
}

test('workflow forwards only validated immutable SHA and preserves build plus dry-run publication', () => {
  const text = readFileSync(
    new URL('../../.github/workflows/release-frontend.yml', import.meta.url),
    'utf8',
  );
  assertWrapper(text);
  for (const bad of [
    text.replace(
      'ref: ${{ needs.preflight.outputs.source }}',
      'ref: ${{ github.ref }}',
    ),
    text.replace('    needs: preflight', ''),
    text.replace("inputs.dry_run && ' --dry-run'", "inputs.dry_run && ''"),
    text.replace(
      'verify-built ${{ needs.preflight.outputs.source }}',
      'verify-built ${{ inputs.source_ref }}',
    ),
  ])
    assert.throws(() => assertWrapper(bad));
  const ci = readFileSync(
    new URL('../../.github/workflows/ci.yml', import.meta.url),
    'utf8',
  );
  assert.match(
    ci,
    /release-preflight-policy:[\s\S]*node --test tools\/release-frontend\/preflight\.test\.mjs/,
  );
});
