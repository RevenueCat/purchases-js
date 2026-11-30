# Development

This guide covers building, testing, and linting `@revenuecat/purchases-js` locally. Commands use pnpm, pinned in the `packageManager` field of `package.json`. To use the SDK in an app, see the [README](https://github.com/RevenueCat/purchases-js/blob/main/README.md).

## Install the library in a local project

- Clone the repository
- Install dependencies
- Build the library

```bash
pnpm install
pnpm run build:dev
```

For automatic rebuilds of the web entry point during development, run:

```bash
pnpm run build:dev-watch
```

`build:dev-watch` is web-only. It preserves the Vega artifacts produced by
`build:dev`, but does not rebuild them; rerun `pnpm run build:dev` after
changing code used by the Vega entry point.

To avoid publishing the package you can use pnpm's link feature:

1. In the purchases-js directory, register the package:

```bash
pnpm link
```

2. In your testing project, link to the registered package:

```bash
pnpm link "@revenuecat/purchases-js"
```

> **Note:** Any changes you make to the library will be automatically reflected in your testing project after running `pnpm run build:dev` or `pnpm run build`.

### Using a local `@revenuecat/purchases-ui-js`

The `purchases-ui-js` repository is private, so these steps apply to RevenueCat maintainers only.

When you need to iterate on both `purchases-js` and `purchases-ui-js` together, you can point this repo at a sibling checkout using a `pnpm-workspace.yaml` override (instead of manually editing `package.json`).

1. Place the two repos side by side, for example:

```
Developer/
  purchases-js/
  purchases-ui-js/
```

2. In `purchases-js`, create or edit `pnpm-workspace.yaml` and add:

```yaml
overrides:
  "@revenuecat/purchases-ui-js": "link:../purchases-ui-js"
```

Use the scoped package name (`@revenuecat/purchases-ui-js`). A key like `purchases-ui-js` will not apply the override.

3. Reinstall dependencies from the `purchases-js` root:

```bash
pnpm install
```

4. Verify the override resolved:

```bash
pnpm why @revenuecat/purchases-ui-js
```

You should see `link:../purchases-ui-js`.

5. Build the UI package when you change it (from `purchases-ui-js`), then rebuild or run dev builds in `purchases-js` as needed.

#### Reverting

Remove the override from `pnpm-workspace.yaml` and run `pnpm install` again to return to the published `@revenuecat/purchases-ui-js` version.

## Running Storybook

```bash
pnpm run storybook
```

### Environment Setup for Purchase Stories

> **Note:** This setup is only required if you need to test Storybook stories involving the `payment-entry` page.

To run these specific stories, you'll need to set up some environment variables:

1. Create a test account in Stripe
2. Create a `.env.development.local` file and set the following variables:

```bash
VITE_STORYBOOK_PUBLISHABLE_API_KEY="pk_test_1234567890"
VITE_STORYBOOK_ACCOUNT_ID="acct_1234567890"
```

## Running tests

```bash
pnpm run test
```

## Running linters

```bash
pnpm run test:typecheck
pnpm run svelte-check
pnpm run format:check
pnpm run lint
```

## Running E2E tests

See the [demo app README](https://github.com/RevenueCat/purchases-js/blob/main/examples/webbilling-demo/README.md#e2e-tests).

## Update API specs

```bash
pnpm run extract-api
```

This will update the files in `api-report` and `vega/api-report` with the latest public API for both packages.
If it has uncommitted changes, CI tests will fail. Run this command and commit the changes if
they are expected.

## Publishing a new version

See [RELEASING.md](https://github.com/RevenueCat/purchases-js/blob/main/RELEASING.md) for automated, manual, and hotfix releases.
