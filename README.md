# @revenuecat/purchases-js

The RevenueCat SDK for the web. Sell subscriptions and other purchases in your web app through RevenueCat Billing, Stripe Billing, or Paddle Billing.

[![npm version](https://img.shields.io/npm/v/@revenuecat/purchases-js.svg)](https://www.npmjs.com/package/@revenuecat/purchases-js) [![License: MIT](https://img.shields.io/npm/l/@revenuecat/purchases-js.svg)](https://github.com/RevenueCat/purchases-js/blob/main/LICENSE)

[Docs](https://www.revenuecat.com/docs/web/overview?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js) · [Install guide](https://www.revenuecat.com/docs/getting-started/installation/web-sdk?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js) · [SDK reference](https://revenuecat.github.io/purchases-js-docs/) · [Changelog](https://github.com/RevenueCat/purchases-js/releases)

## Requirements

The SDK runs in modern browsers.

The npm package ships ESM (`import`) and UMD (`require` and script tags) builds, with TypeScript type definitions.

## Installation

Install the package from npm:

```shell
npm install --save @revenuecat/purchases-js
```

- yarn: `yarn add @revenuecat/purchases-js`. See the [install guide](https://www.revenuecat.com/docs/getting-started/installation/web-sdk?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js).
- Script tag from unpkg (`https://unpkg.com/@revenuecat/purchases-js`), for testing: call methods on `Purchases.Purchases`, for example `Purchases.Purchases.configure()`. See the [installation note](https://www.revenuecat.com/docs/web/web-billing/web-sdk?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js#installation).

| Package                                                                                                                                                               | What it's for                                                         | When you need it                                                      |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `@revenuecat/purchases-js`                                                                                                                                            | Purchases, Paywalls, entitlements, and subscription status on the web | Web apps                                                              |
| [`@revenuecat/purchases-js-vega`](https://www.revenuecat.com/docs/getting-started/installation/vega?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js) | Amazon Appstore purchases on Vega OS. Public beta                     | You build a Vega OS app. Use it instead of `@revenuecat/purchases-js` |

## Quick start

Before you start, create a RevenueCat project and either a web config for RevenueCat Billing, Stripe Billing, or Paddle Billing, or a Test Store. Then add products, an Offering, and an entitlement. See [setting up the Web SDK](https://www.revenuecat.com/docs/web/web-billing/web-sdk?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js#general-setup).

Configure the SDK once with your public API key (a sandbox or Test Store key while you test) and the user's App User ID from your own authentication system:

```ts
import { Purchases } from "@revenuecat/purchases-js";

const appUserId = authentication.getAppUserId(); // Replace with your own authentication system
const purchases = Purchases.configure({
  apiKey: WEB_BILLING_PUBLIC_API_KEY,
  appUserId: appUserId,
});
```

For anonymous purchases, pass `Purchases.generateRevenueCatAnonymousAppUserId()` as the App User ID and turn on [Redemption Links](https://www.revenuecat.com/docs/web/redemption-links?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js) in the dashboard.

Check whether the user has an active entitlement before you show a paywall:

```ts
const customerInfo = await Purchases.getSharedInstance().getCustomerInfo();
if ("gold_entitlement" in customerInfo.entitlements.active) {
  // Grant user access to the entitlement "gold_entitlement"
  grantEntitlementAccess();
}
```

## What's included

- [Paywalls](https://www.revenuecat.com/docs/web/paywalls?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): build paywalls in the dashboard, then call `presentPaywall()` to render one in an element on your page and handle checkout.
- [Express checkout](https://www.revenuecat.com/docs/tools/paywalls/creating-paywalls/components?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js#express-checkout): add an Apple Pay or Google Pay button to a RevenueCat Billing paywall. Which one appears depends on the user's device and browser.
- [Placements](https://www.revenuecat.com/docs/tools/targeting/placements?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): serve a different Offering at each paywall location in your app.
- [Custom paywall impressions](https://www.revenuecat.com/docs/getting-started/tracking-custom-paywall-impressions?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): call `trackCustomPaywallImpression()` when users see a paywall you built yourself.
- [Test Store](https://www.revenuecat.com/docs/test-and-launch/sandbox/test-store?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): test purchases before you connect a billing engine.
- [In-app currency](https://www.revenuecat.com/docs/offerings/in-app-currency?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): read the current Customer's in-app currency balances.
- [Redemption Links](https://www.revenuecat.com/docs/web/redemption-links?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): after an anonymous purchase, the SDK returns a one-time link in `redemptionInfo` for you to show, so users can unlock the purchase in your mobile app.
- [Customer Portal](https://www.revenuecat.com/docs/web/web-billing/customer-portal?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): a no-code page that comes with RevenueCat Billing, where users cancel a subscription, update their payment method, and download receipts. Users open it from the link in each email RevenueCat Billing sends them.

## Documentation

- [Install guide](https://www.revenuecat.com/docs/getting-started/installation/web-sdk?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): npm and yarn install commands.
- [Web SDK guide](https://www.revenuecat.com/docs/web/web-billing/web-sdk?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): billing engine setup, configuration, identified and anonymous Customers, entitlement checks, Offerings, and purchases.
- [RevenueCat Web overview](https://www.revenuecat.com/docs/web/overview?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): the three billing engines and other ways to sell on the web, such as Web Purchase Links.
- [Testing web purchases](https://www.revenuecat.com/docs/web/web-billing/testing?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): sandbox testing for RevenueCat Billing, Stripe Billing, and Paddle Billing.
- [Vega OS install guide](https://www.revenuecat.com/docs/getting-started/installation/vega?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): install and configure `@revenuecat/purchases-js-vega` (public beta).
- [SDK reference](https://revenuecat.github.io/purchases-js-docs/): every public class and method in `@revenuecat/purchases-js`.

## Using an AI coding agent

Your agent's training data is likely older than the current version of this SDK. Point it at current sources:

- [llms.txt](https://www.revenuecat.com/docs/llms.txt?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): an index of the docs. Add `.md` to any docs URL for a Markdown version.
- [RevenueCat MCP server](https://www.revenuecat.com/docs/tools/mcp?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js): lets your agent read and change your RevenueCat project configuration.
- [AI Toolkit](https://github.com/RevenueCat/ai-toolkit): installs RevenueCat skills and the MCP server in one step.
- [Releases](https://github.com/RevenueCat/purchases-js/releases): check the latest version before adding the dependency.

## Getting help

- Bugs: open an issue in [this repo](https://github.com/RevenueCat/purchases-js/issues).
- Account or configuration questions: [RevenueCat Support](https://www.revenuecat.com/docs/revenuecat-support/support-first-steps?utm_source=github&utm_medium=sdk_readme&utm_content=purchases-js).
- Discussion: [RevenueCat Community](https://community.revenuecat.com/).

## Contributing

This repository is published from the `main` branch and release tags of RevenueCat's internal development repository. Issues are tracked here. Pull requests are welcome: a maintainer reviews them here and brings accepted changes into the internal repository, so they can't be merged directly.

See the [contributing guide](https://github.com/RevenueCat/purchases-js/blob/main/DEVELOPMENT.md).

## License

MIT. See [LICENSE](https://github.com/RevenueCat/purchases-js/blob/main/LICENSE).
