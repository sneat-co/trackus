# trackus frontend

Nx workspace for the trackus frontend: the standalone `trackus-app` and the
publishable `@sneat/extension-trackus-{contract,shared,internal}` libraries
(extension library-architecture convention — see the
[root README](../README.md#library-structure-extension-library-architecture-convention)).

- **Nx** 22 · **Angular** 21 · **Ionic** 8 · **pnpm**

## Setup

```bash
pnpm install
```

## Common tasks

```bash
pnpm exec nx serve trackus-app          # run the app locally
pnpm exec nx build ext-trackus-shared   # build a publishable tier library
pnpm exec nx run-many -t lint test build
pnpm exec nx e2e trackus-app-e2e        # end-to-end tests
```

## Layout

```
frontend/
├── apps/
│   └── trackus-app/                  # standalone trackus.app (Ionic shell)
└── libs/
    └── extensions/trackus/
        ├── contract/                # @sneat/extension-trackus-contract
        ├── shared/                  # @sneat/extension-trackus-shared
        └── internal/                # @sneat/extension-trackus-internal
```

> Projects are generated incrementally during the extraction; see the repo
> root README for the overall plan.
