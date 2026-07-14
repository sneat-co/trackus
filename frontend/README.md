# trackus frontend

Nx workspace for the private Trackus implementation. Its standalone AnyMeter
app composes the published `@sneat/extension-trackus-contract` with the local
`@sneat/extension-trackus` runtime.

- **Nx** 22 · **Angular** 21 · **Ionic** 8 · **pnpm**

## Setup

```bash
pnpm install
```

## Common tasks

```bash
pnpm exec nx serve anymeter-app         # run the app locally
pnpm exec nx build ext-trackus-runtime  # build the runtime library
pnpm exec nx run-many -t lint test build
pnpm exec nx e2e trackus-app-e2e        # end-to-end tests
```

## Layout

```
frontend/
├── apps/
│   └── anymeter-app/                 # standalone AnyMeter.app (Ionic shell)
└── libs/
    └── extensions/trackus/
        └── runtime/                 # @sneat/extension-trackus
```

The public contract lives in the separate `ext-trackus` repository.
