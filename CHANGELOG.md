## 1.85.0
## RevenueCat SDK
### ✨ New Features
* feat(paywalls): \[EXTERNAL\] forward skipSuccessPage to checkout (RevenueCat/purchases-js#1323) via @yefim ([`cbe347e`](https://github.com/RevenueCat/purchases-js/commit/cbe347ebf008191a594a53d029b227dcbf494038)) via Hernan Meydac Jean (@verlic-rc) ([RevenueCat/purchases#764](https://github.com/RevenueCat/purchases/pull/764))
* feat(paywalls): send interactions on every flow step on Web ([`ba1f6d5`](https://github.com/RevenueCat/purchases-js/commit/ba1f6d510e162dd17454602c6b3a71244c87b34a)) via Tomás Ruiz-López (@truizlop) ([RevenueCat/purchases#715](https://github.com/RevenueCat/purchases/pull/715))
* feat(js): present general workflows that own an offering ([`537d4d7`](https://github.com/RevenueCat/purchases-js/commit/537d4d7afe9c16c0579553d7b7452f0ed6729c3f)) via Rosie Watson (@RosieWatson) ([RevenueCat/purchases#633](https://github.com/RevenueCat/purchases/pull/633))
### 🐞 Bugfixes
* fix(js): flush analytics events queued during a retry ([`b1ce988`](https://github.com/RevenueCat/purchases-js/commit/b1ce9883817519e2aaaaa7c712e2775471f31641)) via Rick (@rickvdl) ([RevenueCat/purchases#749](https://github.com/RevenueCat/purchases/pull/749))
* \[EXTERNAL\] fix(paywalls): pick the paywall Chinese localization by script (\#1290) via @irisfield ([`fa537d6`](https://github.com/RevenueCat/purchases-js/commit/fa537d6855273911cab6601e0325dc539b895326)) via Alex Tello Vidal (@alexindris) ([RevenueCat/purchases#741](https://github.com/RevenueCat/purchases/pull/741))
### 📦 Dependency Updates
* ci: Update dependency revenuecat to v9.0.1 ([`b7d22eb`](https://github.com/RevenueCat/purchases-js/commit/b7d22eb1cf959ac5477535a1b6a9f970d3de14aa)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases#711](https://github.com/RevenueCat/purchases/pull/711))

### 🔄 Other Changes
* ci(js): split the e2e tests across containers ([`ea699d1`](https://github.com/RevenueCat/purchases-js/commit/ea699d18e97359ff14bd16cddba2760b897a1d36)) via Toni Rico (@tonidero) ([RevenueCat/purchases#750](https://github.com/RevenueCat/purchases/pull/750))
* ci(android,js): skip Sentry checks on release branches ([`b9be65f`](https://github.com/RevenueCat/purchases-js/commit/b9be65f0a8cfd2149b7d3d30ce234a43fd0b21d8)) via Rick (@rickvdl) ([RevenueCat/purchases#713](https://github.com/RevenueCat/purchases/pull/713))
* ci: update the sdks-common-config orb to 9.0.0 ([`ca30035`](https://github.com/RevenueCat/purchases-js/commit/ca3003565b0bf3f483579f7b312800d4c15220b0)) via Álvaro Brey (@AlvaroBrey) ([RevenueCat/purchases#613](https://github.com/RevenueCat/purchases/pull/613))

## 1.84.2
## RevenueCat SDK
### 📦 Dependency Updates
* ci: Update dependency fastlane-plugin-revenuecat_internal to v0.11.1 ([`ec97d92`](https://github.com/RevenueCat/purchases-js/commit/ec97d92e3efd4f03ce77bac2aa2f2a753ae89dd3)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases#612](https://github.com/RevenueCat/purchases/pull/612))
* \[AUTOMATIC\] purchases-ui-js 4.22.1 =\> 4.22.2 ([`dc85c93`](https://github.com/RevenueCat/purchases-js/commit/dc85c93ace750c689cb39b80d041e982189e5e5c)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases#550](https://github.com/RevenueCat/purchases/pull/550))
* \[AUTOMATIC\] purchases-ui-js 4.22.0 =\> 4.22.1 ([`8f69756`](https://github.com/RevenueCat/purchases-js/commit/8f697562e0944728482a47d595081474712b914f)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases#513](https://github.com/RevenueCat/purchases/pull/513))
* \[RENOVATE\] Update dependency revenuecat to v8.1.0 ([`b4684e3`](https://github.com/RevenueCat/purchases-js/commit/b4684e35baaa71fe7ff161fd868694df48abb4fa)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases#490](https://github.com/RevenueCat/purchases/pull/490))
* \[RENOVATE\] Update dependency fastlane-plugin-revenuecat_internal to v0.11.0 ([`2da6895`](https://github.com/RevenueCat/purchases-js/commit/2da6895fa7e759362af44cc423f61b9e02d973e2)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases#479](https://github.com/RevenueCat/purchases/pull/479))
* \[RENOVATE\] Update dependency fastlane-plugin-sentry to v2.9.0 (js) ([`bd4544b`](https://github.com/RevenueCat/purchases-js/commit/bd4544ba91aa1d6607ed387596c4313dd4854abb)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases#462](https://github.com/RevenueCat/purchases/pull/462))
* \[RENOVATE\] Update dependency revenuecat to v7 ([`dff9528`](https://github.com/RevenueCat/purchases-js/commit/dff9528fd9f2a0e35f7010e0a0d69d0a40094976)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases#353](https://github.com/RevenueCat/purchases/pull/353))
* \[RENOVATE\] Update dependency fastlane-plugin-revenuecat_internal to v0.9.1 ([`799d285`](https://github.com/RevenueCat/purchases-js/commit/799d285498fb27730e7cc79472ab51fa7c287eda)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases#329](https://github.com/RevenueCat/purchases/pull/329))

### 🔄 Other Changes
* ci: enforce committed lockfiles in npm and pnpm installs ([`05427cb`](https://github.com/RevenueCat/purchases-js/commit/05427cb8a30303abfddb4f8eb077b7b75ba7ef32)) via Álvaro Brey (@AlvaroBrey) ([RevenueCat/purchases#624](https://github.com/RevenueCat/purchases/pull/624))
* ci: install gems frozen in the ios, unity and root configs ([`6f3eac4`](https://github.com/RevenueCat/purchases-js/commit/6f3eac4814081a085c6eff6e978dd1addf511baa)) via Álvaro Brey (@AlvaroBrey) ([RevenueCat/purchases#578](https://github.com/RevenueCat/purchases/pull/578))
* chore(js): let hybrids send additional headers through PlatformInfo ([`3e3a71e`](https://github.com/RevenueCat/purchases-js/commit/3e3a71ef30713caa4cb20add10c6c030ecf72124)) via Antonio Pallares (@ajpallares) ([RevenueCat/purchases#530](https://github.com/RevenueCat/purchases/pull/530))
* ci: comment the release on the PRs it includes ([`180d2dd`](https://github.com/RevenueCat/purchases-js/commit/180d2dda2d444c2f0979781c2eb456fcd5a8ff33)) via Álvaro Brey (@AlvaroBrey) ([RevenueCat/purchases#436](https://github.com/RevenueCat/purchases/pull/436))
* docs: document vc balance constaints in docstrings ([`5e924db`](https://github.com/RevenueCat/purchases-js/commit/5e924dbad236c2d459bd1ad777b8dbecf8197cda)) via Will Taylor (@fire-at-will) ([RevenueCat/purchases#432](https://github.com/RevenueCat/purchases/pull/432))
* ci: bump the CircleCI orb to 8.0.0 ([`9fe9fa4`](https://github.com/RevenueCat/purchases-js/commit/9fe9fa450a075a500eb01662ae54b54e02632b0a)) via Álvaro Brey (@AlvaroBrey) ([RevenueCat/purchases#422](https://github.com/RevenueCat/purchases/pull/422))
* ci: remove the internal repo mirror workflows ([`203caf3`](https://github.com/RevenueCat/purchases-js/commit/203caf3f4ec22d1e5dd5d0c5721f186bf440ae41)) via Álvaro Brey (@AlvaroBrey) ([RevenueCat/purchases#415](https://github.com/RevenueCat/purchases/pull/415))
* ci: read the shared Danger rules from this repository ([`804ad52`](https://github.com/RevenueCat/purchases-js/commit/804ad5228bd8c8a519d1e20c9c367939c7b5e09b)) via Álvaro Brey (@AlvaroBrey) ([RevenueCat/purchases#389](https://github.com/RevenueCat/purchases/pull/389))
* chore(ci): bump Node to 26.15.1 for the JSON.parse advisory ([`91d8640`](https://github.com/RevenueCat/purchases-js/commit/91d86407631c6a434da8c79b9e1e9fc4984fc8f1)) via Antonio Pallares (@ajpallares) ([RevenueCat/purchases#386](https://github.com/RevenueCat/purchases/pull/386))
* chore: add gem checksums to every SDK Gemfile.lock ([`bc93cdc`](https://github.com/RevenueCat/purchases-js/commit/bc93cdca813ce4e2dd685726a97a0f1b93ec09ad)) via Álvaro Brey (@AlvaroBrey) ([RevenueCat/purchases#355](https://github.com/RevenueCat/purchases/pull/355))
* ci: bump the external PR notifications workflow ([`8c23a51`](https://github.com/RevenueCat/purchases-js/commit/8c23a51f3f33aed9307e76b1521b5d8cd20eb11f)) via Álvaro Brey (@AlvaroBrey) ([RevenueCat/purchases#341](https://github.com/RevenueCat/purchases/pull/341))
* ci(js): remove Chromatic ([`de50d44`](https://github.com/RevenueCat/purchases-js/commit/de50d44db28d7e58d7b2d48111a550c5b6539dde)) via Toni Rico (@tonidero) ([RevenueCat/purchases#323](https://github.com/RevenueCat/purchases/pull/323))
* ci(js): upload Storybook snapshots to Sentry ([`181a213`](https://github.com/RevenueCat/purchases-js/commit/181a213ff130b508bd439044c015b3123ff26e7d)) via Toni Rico (@tonidero) ([RevenueCat/purchases#322](https://github.com/RevenueCat/purchases/pull/322))

## 1.84.1
## RevenueCat SDK
### 📦 Dependency Updates
* \[RENOVATE\] Update dependency revenuecat to v6.8.0 ([`fce3bb4`](https://github.com/RevenueCat/purchases-js/commit/fce3bb408d27a64e9fe8a3cc2ea2bc999678dcc1)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases-js_internal#127](https://github.com/RevenueCat/purchases-js_internal/pull/127))

### 🔄 Other Changes
* ci(js): develop, export and release js from the monorepo ([`5d01dba`](https://github.com/RevenueCat/purchases-js/commit/5d01dba365abfbc14c3450956efae4cb01d33935)) via Álvaro Brey (@AlvaroBrey) ([RevenueCat/purchases#320](https://github.com/RevenueCat/purchases/pull/320))

## 1.84.0
## RevenueCat SDK
### ✨ New Features
* WEB-5038 \| Require localized withdrawal consent ([`2204ab1`](https://github.com/RevenueCat/purchases-js/commit/2204ab183efb20f0b722526ba0614281428003e5)) via Nicola Sacco (@nicfix) ([RevenueCat/purchases-js_internal#114](https://github.com/RevenueCat/purchases-js_internal/pull/114))
### 🐞 Bugfixes
* fix: Show an error when Stripe does not render a card decline ([`272d9a6`](https://github.com/RevenueCat/purchases-js/commit/272d9a69c82e04ee59ac9bf753e4287e52c1fc68)) via Víctor Ferrer García (@vicfergar) ([RevenueCat/purchases-js_internal#118](https://github.com/RevenueCat/purchases-js_internal/pull/118))
### 📦 Dependency Updates
* \[RENOVATE\] Update dependency fastlane-plugin-revenuecat_internal to v0.9.0 ([`53f4a64`](https://github.com/RevenueCat/purchases-js/commit/53f4a6453a336e1b8be94fd9b63a218f21624ddd)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases-js_internal#120](https://github.com/RevenueCat/purchases-js_internal/pull/120))
* \[RENOVATE\] Update dependency fastlane to v2.243.0 ([`2b3682d`](https://github.com/RevenueCat/purchases-js/commit/2b3682dd3cb4ea566ad10ba8bcb3cf8f3f7adc12)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases-js_internal#112](https://github.com/RevenueCat/purchases-js_internal/pull/112))

### 🔄 Other Changes
* ci: notify rc-workflows after a release is published ([`dcb062e`](https://github.com/RevenueCat/purchases-js/commit/dcb062ea15954760ab0079a78a4fc9257463352e)) via Franco Correa (@francocorreasosa) ([RevenueCat/purchases-js_internal#111](https://github.com/RevenueCat/purchases-js_internal/pull/111))
* ci: replace deprecated pipeline.trigger_source with pipeline.trigger.type ([`9bb7cbf`](https://github.com/RevenueCat/purchases-js/commit/9bb7cbf9ce1b4457349a20bd6efd5e5757683b66)) via Toni Rico (@tonidero) ([RevenueCat/purchases-js_internal#119](https://github.com/RevenueCat/purchases-js_internal/pull/119))
* ci: docs deploy key and js secret contexts for runs from a folder ([`2855759`](https://github.com/RevenueCat/purchases-js/commit/2855759c1df33bc1e5b8cb0e932d4e793d60d547)) via Álvaro Brey (@AlvaroBrey) ([RevenueCat/purchases-js_internal#116](https://github.com/RevenueCat/purchases-js_internal/pull/116))
* ci: run from a subfolder when sdk_root is set, mirror into the monorepo ([`ca5500b`](https://github.com/RevenueCat/purchases-js/commit/ca5500b57ded9b438348126e45aaac333f9b7fe4)) via Álvaro Brey (@AlvaroBrey) ([RevenueCat/purchases-js_internal#115](https://github.com/RevenueCat/purchases-js_internal/pull/115))

## 1.83.0
## RevenueCat SDK
### ✨ New Features
* \[WST-1290\] Expose External Checkouts in the Web SDK ([`39853b1`](https://github.com/RevenueCat/purchases-js/commit/39853b1e71fb6925c7dd652a2c8e6f9672cdf49c)) via Nicola Sacco (@nicfix) ([RevenueCat/purchases-js_internal#101](https://github.com/RevenueCat/purchases-js_internal/pull/101))
* \[WEB-5024\] Fixed amount discounts get correct duration label ([`23f7a6f`](https://github.com/RevenueCat/purchases-js/commit/23f7a6fa98d2642f9057ebbe251fd6902b779d32)) via James O'Donnell (@james-od) ([RevenueCat/purchases-js_internal#103](https://github.com/RevenueCat/purchases-js_internal/pull/103))
### 📦 Dependency Updates
* \[RENOVATE\] Update dependency fastlane-plugin-revenuecat_internal to v0.8.0 ([`c295e0b`](https://github.com/RevenueCat/purchases-js/commit/c295e0b4836cc299374eec3cf41392a3255de8cd)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases-js_internal#109](https://github.com/RevenueCat/purchases-js_internal/pull/109))
* \[RENOVATE\] Update dependency revenuecat to v6.7.0 ([`f9955d1`](https://github.com/RevenueCat/purchases-js/commit/f9955d1e9832cad2a54ab658ad9313ae2f36b101)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases-js_internal#108](https://github.com/RevenueCat/purchases-js_internal/pull/108))
* \[RENOVATE\] Update dependency fastlane-plugin-revenuecat_internal to v0.7.0 ([`59de372`](https://github.com/RevenueCat/purchases-js/commit/59de3729a8ce03a5c12860af930ba6cd6206c5f1)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases-js_internal#107](https://github.com/RevenueCat/purchases-js_internal/pull/107))
* \[RENOVATE\] Update dependency fastlane-plugin-revenuecat_internal to v0.6.0 ([`d957be8`](https://github.com/RevenueCat/purchases-js/commit/d957be8c600df20b4f5539fe9d9a9234b236cc8f)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases-js_internal#92](https://github.com/RevenueCat/purchases-js_internal/pull/92))
* \[RENOVATE\] Update dependency revenuecat to v6.6.0 ([`727389f`](https://github.com/RevenueCat/purchases-js/commit/727389ffb4d7a82cc1d8d78be01b8988dd467ed5)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases-js_internal#105](https://github.com/RevenueCat/purchases-js_internal/pull/105))
* \[RENOVATE\] Update dependency revenuecat to v6.5.0 ([`b1fa0af`](https://github.com/RevenueCat/purchases-js/commit/b1fa0afe9993c799d3af2c10f56a49eab9cb6b6b)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases-js_internal#93](https://github.com/RevenueCat/purchases-js_internal/pull/93))

### 🔄 Other Changes
* ci: link public commits and internal PRs in release notes ([`9791c96`](https://github.com/RevenueCat/purchases-js/commit/9791c96d6db1188035234f8f994a08201be9372a)) via Antonio Pallares (@ajpallares) ([RevenueCat/purchases-js_internal#106](https://github.com/RevenueCat/purchases-js_internal/pull/106))
* \[AUTOMATIC\] Update generated error codes ([`a71f472`](https://github.com/RevenueCat/purchases-js/commit/a71f4728bce087053829b9131390c1902d95d3a9)) via RevenueCat Git Bot (@RCGitBot) ([RevenueCat/purchases-js_internal#102](https://github.com/RevenueCat/purchases-js_internal/pull/102))
* test(paywalls): prove web ignores stack glass_effect ([`6bb3b73`](https://github.com/RevenueCat/purchases-js/commit/6bb3b7387430804a2de58b0f555518843d985c56)) via Tomás Ruiz-López (@truizlop) ([RevenueCat/purchases-js_internal#90](https://github.com/RevenueCat/purchases-js_internal/pull/90))

## 1.82.0
## RevenueCat SDK
### 🐞 Bugfixes
* Paddle summary card contrast via Hernan Meydac Jean (@verlic-rc)
### 📦 Dependency Updates
* [AUTOMATIC] purchases-ui-js 4.20.1 => 4.22.0 via RevenueCat Git Bot (@RCGitBot)

### 🔄 Other Changes
* ci: install gems in the update-error-codes job via Álvaro Brey (@AlvaroBrey)

## 1.81.0
## RevenueCat SDK
### 🐞 Bugfixes
* fix(i18n): use informal "je" consistently in Dutch checkout strings via Jamie Holwill (@jholwill)
* fix(paddle): show the full billing period in the inline order summary via Hernan Meydac Jean (@verlic-rc)
* fix(paddle): show discount row in inline order summary via Hernan Meydac Jean (@verlic-rc)
* [EXTERNAL] Use the Chinese translations for locales such as zh-TW and zh-CN (#1278) via @irisfield via Álvaro Brey (@AlvaroBrey)
### 📦 Dependency Updates
* [RENOVATE] Update dependency revenuecat to v6.1.0 via RevenueCat Git Bot (@RCGitBot)
* [RENOVATE] Update dependency fastlane-plugin-revenuecat_internal to v0.4.0 via RevenueCat Git Bot (@RCGitBot)

## 1.80.0
## RevenueCat SDK
### ✨ New Features
* feat(paywalls): add PaywallListener.onFlowEvent for flow steps and paywall impressions via Álvaro Brey (@AlvaroBrey)
* feat(paywalls): track flow close and an impression per paywall step via Álvaro Brey (@AlvaroBrey)
### 📦 Dependency Updates
* [RENOVATE] Update dependency revenuecat to v6 via RevenueCat Git Bot (@RCGitBot)
* [RENOVATE] Update dependency revenuecat to v4.17.1 via RevenueCat Git Bot (@RCGitBot)
* [RENOVATE] Update dependency revenuecat to v4.17.0 via RevenueCat Git Bot (@RCGitBot)
* [RENOVATE] Update dependency revenuecat to v4.16.0 via RevenueCat Git Bot (@RCGitBot)
* [RENOVATE] Update dependency revenuecat to v4.15.0 via RevenueCat Git Bot (@RCGitBot)

### 🔄 Other Changes
* docs: rewrite the README and move contributor docs to DEVELOPMENT.md via Aloysius Paredes (@aloysius-rc)
* chore(deps): bump flatted from 3.3.2 to 3.4.4 via dependabot[bot] (@dependabot[bot])
* Add all-tasks-succeeded job to CircleCI via Toni Rico (@tonidero)

## 1.79.0
## RevenueCat SDK
### ✨ New Features
* feat(events): include app session in paywall and workflow events via Takeichi Kanzaki Cabrera (@tkanzakic)
### 📦 Dependency Updates
* [RENOVATE] Update ruby-dependencies to v9.6.2 via RevenueCat Git Bot (@RCGitBot)

### 🔄 Other Changes
* chore(deps): bump joi from 17.13.8 to 17.13.9 via dependabot[bot] (@dependabot[bot])
* Allow passing a version to the CircleCI bump action via Toni Rico (@tonidero)
* chore(deps): bump devalue from 5.6.2 to 5.9.4 via dependabot[bot] (@dependabot[bot])
* Upgrade Storybook to 9.1.21 and patch the Vite tooling via Nicola Sacco (@nicfix)
* Upgrade the web billing demo to Vitest 4 via Nicola Sacco (@nicfix)
* Update transitive shell-quote to 1.12.0 via Nicola Sacco (@nicfix)
* chore(deps): bump ws from 8.18.0 to 8.23.0 via dependabot[bot] (@dependabot[bot])
* chore(deps): bump shell-quote from 1.10.0 to 1.12.0 in /examples/amazonvega-demo/PurchaseTester via dependabot[bot] (@dependabot[bot])
* chore(deps): bump nokogiri from 1.19.4 to 1.19.5 via dependabot[bot] (@dependabot[bot])
* chore(deps): bump postcss from 8.5.6 to 8.5.33 in /examples/webbilling-demo via dependabot[bot] (@dependabot[bot])
* chore(deps): bump brace-expansion from 1.1.18 to 1.1.22 in /examples/amazonvega-demo/PurchaseTester via dependabot[bot] (@dependabot[bot])
* chore(deps): bump compression from 1.8.1 to 1.8.2 in /examples/amazonvega-demo/PurchaseTester via dependabot[bot] (@dependabot[bot])
* chore(deps): bump rollup from 4.50.2 to 4.68.8 in /examples/webbilling-demo via dependabot[bot] (@dependabot[bot])
* chore(deps): bump source-map-js from 1.2.1 to 1.2.4 in /examples/webbilling-demo via dependabot[bot] (@dependabot[bot])
* chore(deps): bump markdown-it from 14.1.0 to 14.3.3 via dependabot[bot] (@dependabot[bot])
* chore(deps): bump ajv from 6.12.6 to 6.15.0 via dependabot[bot] (@dependabot[bot])
* chore(deps): bump form-data from 4.0.4 to 4.0.6 via dependabot[bot] (@dependabot[bot])

## 1.78.1
## RevenueCat SDK
### 📦 Dependency Updates
* [RENOVATE] Update dependency revenuecat to v4.13.1 via RevenueCat Git Bot (@RCGitBot)

### 🔄 Other Changes
* chore: gate checkout with an internal flags option via Víctor Ferrer García (@vicfergar)
* chore(deps): bump fastlane-plugin-revenuecat_internal to v0.3.1 via Antonio Pallares (@ajpallares)
* chore: bump Ruby to 3.3.14 for the Regexp/String security advisory via Tony Cosentini (@tonycosentini)

## 1.78.0
## RevenueCat SDK
### 🐞 Bugfixes
* fix: keep unfinished checkout disabled until it is ready via Víctor Ferrer García (@vicfergar)

## 1.77.0
## RevenueCat SDK
### ✨ New Features
* [WST-1200] Resume External purchases from checkout tokens via Nicola Sacco (@nicfix)
### 📦 Dependency Updates
* [AUTOMATIC] purchases-ui-js 4.19.2 => 4.20.1 via RevenueCat Git Bot (@RCGitBot)

### 🔄 Other Changes
* style: apply more oxlint fixes via Nihal Gonsalves (@nihalgonsalves)
* feat(payrails): enable checkout now that the SDK import is safe via Víctor Ferrer García (@vicfergar)

## 1.76.0
### 🔄 Other Changes
* feat(payrails): show store instrument checkbox when `alwaysStoreInstrument` is `false` via Víctor Ferrer García (@vicfergar)
* refactor: use type only imports, verbatimModuleSyntax via Nihal Gonsalves (@nihalgonsalves)
* style: use shared RevenueCat/esconfig via Nihal Gonsalves (@nihalgonsalves)
* devex: use oxlint/oxfmt/lefthook instead of eslint/prettier/husky via Nihal Gonsalves (@nihalgonsalves)
* chore: bump chromatic to 18.14.5 via Álvaro Brey (@AlvaroBrey)

## 1.75.0
## RevenueCat SDK
### ✨ New Features
* [WEB-4870] Map RC Billing appearance settings to Payrails SDK (#1312) via James O'Donnell (@james-od)
* feat(paywalls): add discount variables (#1252) via andsolleiro (@andsolleiro)
### 🐞 Bugfixes
* [EXTERNAL] fix: use the subscription's original purchase date for entitlements via @RaphaelFakhri (#1309) via Will Taylor (@fire-at-will)
### 📦 Dependency Updates
* [RENOVATE] Update dependency revenuecat to v4.8.0 (#1288) via RevenueCat Git Bot (@RCGitBot)
* [AUTOMATIC] purchases-ui-js 4.19.0 => 4.19.2 (#1306) via RevenueCat Git Bot (@RCGitBot)

### 🔄 Other Changes
* Bump fastlane-plugin-revenuecat_internal from `996879c` to `52a8b95` (#1317) via Antonio Pallares (@ajpallares)
* Make live tax E2E tests opt-in and fix pricing assertions (#1293) via Pol Miro (@polmiro)
* ci: Fix pnpm cache restore failing with permission denied in CI jobs (#1311) via Álvaro Brey (@AlvaroBrey)
* Restrict GitHub tokens to the jobs that need them (#1310) via Antonio Pallares (@ajpallares)

## 1.74.0
## RevenueCat SDK
### 🐞 Bugfixes
* fix(vega): fix Vega app release builds failing to compile with Hermes (#1303) via Álvaro Brey (@AlvaroBrey)
### 📦 Dependency Updates
* [AUTOMATIC] purchases-ui-js 4.18.3 => 4.19.0 (#1298) via RevenueCat Git Bot (@RCGitBot)
* [AUTOMATIC] purchases-ui-js 4.18.1 => 4.18.3 (#1286) via RevenueCat Git Bot (@RCGitBot)
* [AUTOMATIC] purchases-ui-js 4.18.0 => 4.18.1 (#1285) via RevenueCat Git Bot (@RCGitBot)
* [AUTOMATIC] purchases-ui-js 4.17.4 => 4.18.0 (#1282) via RevenueCat Git Bot (@RCGitBot)
* [AUTOMATIC] purchases-ui-js 4.17.3 => 4.17.4 (#1277) via RevenueCat Git Bot (@RCGitBot)
* [AUTOMATIC] purchases-ui-js 4.17.2 => 4.17.3 (#1276) via RevenueCat Git Bot (@RCGitBot)

### 🔄 Other Changes
* ci: enable trusted publishing (#1301) via Nihal Gonsalves (@nihalgonsalves)
* build: support new node 26 LTS (#1287) via Nihal Gonsalves (@nihalgonsalves)
* ci: skip real tax e2e until 2026-11-16 (#1292) via Álvaro Brey (@AlvaroBrey)
* ci: lint GitHub Actions workflows with actionlint (#1291) via Álvaro Brey (@AlvaroBrey)
* chore(deps-dev): bump vite from 6.4.4 to 6.4.5 (#1283) via dependabot[bot] (@dependabot[bot])
* chore(deps): bump fastlane from 2.241.1 to 2.241.2 (#1281) via dependabot[bot] (@dependabot[bot])
* chore(deps-dev): bump vite from 6.4.1 to 6.4.4 (#1260) via dependabot[bot] (@dependabot[bot])
* chore(payrails): Enforce payment method storage (#1274) via Víctor Ferrer García (@vicfergar)

## 1.73.2
## RevenueCat SDK
### 🐞 Bugfixes
* [EXTERNAL] Match regional browser locales to paywall locales (#1264) via @irisfield (#1270) via Burdock (@lburdock)
* [EXTERNAL] Return a PurchasesError for non-JSON error responses (#1265) via @irisfield (#1269) via Burdock (@lburdock)
### 📦 Dependency Updates
* [AUTOMATIC] purchases-ui-js 4.17.1 => 4.17.2 (#1266) via RevenueCat Git Bot (@RCGitBot)

## 1.73.1
## RevenueCat SDK
### 🐞 Bugfixes
* Lazy import payrails (#1257) via James O'Donnell (@james-od)

### 🔄 Other Changes
* ci: bump Node to 24.22.1 (#1258) via Álvaro Brey (@AlvaroBrey)

## 1.73.0
## RevenueCat SDK
### ✨ New Features
* feat: add OwnershipType.assigned (#1255) via Will Taylor (@fire-at-will)
* [WST-1125] Start backend sessions before external checkout (#1247) via Nicola Sacco (@nicfix)

## 1.72.0
## RevenueCat SDK
### ✨ New Features
* feat(sdk): purchase external products through hosted checkout (WST-1113) (#1235) via Nicola Sacco (@nicfix)
* feat(sdk): present external products and prices (WST-1109) (#1234) via Nicola Sacco (@nicfix)
### 🐞 Bugfixes
* [WEB-4683] Add customer checkout routes to avoid subscriber token header (#1241) via James O'Donnell (@james-od)
* [WEB-4804] Show taxed total in trial renewal terms (#1232) via James O'Donnell (@james-od)
### 📦 Dependency Updates
* [AUTOMATIC] purchases-ui-js 4.15.0 => 4.17.1 (#1249) via RevenueCat Git Bot (@RCGitBot)
* [AUTOMATIC] purchases-ui-js 4.14.2 => 4.15.0 (#1243) via RevenueCat Git Bot (@RCGitBot)
* [AUTOMATIC] purchases-ui-js 4.14.0 => 4.14.2 (#1237) via RevenueCat Git Bot (@RCGitBot)

### 🔄 Other Changes
* Auto-approve and auto-merge purchases-ui-js bump PRs (#1242) via Facundo Menzella (@facumenzella)
* chore(deps): bump fastlane from 2.241.0 to 2.241.1 (#1251) via dependabot[bot] (@dependabot[bot])
* feat(payrails): add Payrails drop-in support to Web Billing (#1244) via Víctor Ferrer García (@vicfergar)
* Read npm token from `npm-publishing` CircleCI context (#1246) via Álvaro Brey (@AlvaroBrey)
* chore(deps): bump fastlane from 2.240.1 to 2.241.0 (#1239) via dependabot[bot] (@dependabot[bot])

## 1.71.0
## RevenueCat SDK
### ✨ New Features
* Support norwegian locales (#1221) via James O'Donnell (@james-od)
### 🐞 Bugfixes
* Remove duplicate units (#1236) via Burdock (@lburdock)
* fix(downgrades) Update display of downgrade information (#1209) via Burdock (@lburdock)
* Key lifetime period variables off the package, not the product type (#1184) via Josh Holtz (@joshdholtz)

### 🔄 Other Changes
* Add Stripe Billing Sandbox API Key check for X-Is-Sandbox Header (#1231) via Alejandra Wetsch (@mawr92)
* Bump CI to Ruby 3.3 (#1229) via Josh Holtz (@joshdholtz)
* Add AGENTS.md for AI coding agent guidance (#780) via Facundo Menzella (@facumenzella)

## 1.70.0
## RevenueCat SDK
### ✨ New Features
* feat(test-store): apply app branding to the Test Store purchase modal (#1192) via Franco Correa (@francocorreasosa)

## 1.69.0
## RevenueCat SDK
### ✨ New Features
* feat(test-store): send funnel step and purchase metadata on Test Store receipts (#1191) via Franco Correa (@francocorreasosa)
### 📦 Dependency Updates
* [AUTOMATIC] purchases-ui-js 4.13.0 => 4.14.0 (#1222) via RevenueCat Git Bot (@RCGitBot)
* [AUTOMATIC] purchases-ui-js 4.12.5 => 4.13.0 (#1220) via RevenueCat Git Bot (@RCGitBot)

### 🔄 Other Changes
* chore(deps): bump fastlane-plugin-revenuecat_internal from `9f7a03e` to `4c49d48` (#1215) via dependabot[bot] (@dependabot[bot])

## 1.68.0
## RevenueCat SDK
### 🐞 Bugfixes
* fix(stripe): drop the recurring interval from a single-charge intro (#1210) via Deema AlShamaa (@dalshamaa)
* Haley/paddle discount UI fix (#1212) via HaleyRevcat (@HaleyRevcat)
* fix(vega): properly handle null productData response (#1211) via Will Taylor (@fire-at-will)
### 📦 Dependency Updates
* [AUTOMATIC] purchases-ui-js 4.12.4 => 4.12.5 (#1214) via RevenueCat Git Bot (@RCGitBot)
* [AUTOMATIC] purchases-ui-js 4.12.2 => 4.12.4 (#1213) via RevenueCat Git Bot (@RCGitBot)

## 1.67.1
## RevenueCat SDK
### 🐞 Bugfixes
* fix(vega): update vega peer dependency ranges (#1207) via Will Taylor (@fire-at-will)

## 1.67.0
## RevenueCat SDK
### ✨ New Features
* feat(vega): support for Amazon App Store on Vega OS (#1081) via Will Taylor (@fire-at-will)

### 🔄 Other Changes
* other: migrate newer Package.webBillingProduct usages to Package.product (#1197) via Will Taylor (@fire-at-will)

## 1.66.0
## RevenueCat SDK
### ✨ New Features
* feat: introduce Package.product (#1130) via Will Taylor (@fire-at-will)
### 🐞 Bugfixes
* fix(paywalls): pass monthly price so relative_discount can scope to tabs (#1199) via Jamie Holwill (@jholwill)
### 📦 Dependency Updates
* [RENOVATE] Update dependency revenuecat to v4.6.2 (#1200) via RevenueCat Git Bot (@RCGitBot)

## 1.65.0
## RevenueCat SDK
### 🐞 Bugfixes
* feat: add support for custom checkout purchase buttons on web (#1185) via Jamie Holwill (@jholwill)

## 1.64.0
## RevenueCat SDK
### ✨ New Features
* feat(paywalls): add `offer_price_with_zero` variables (#1136) via Facundo Menzella (@facumenzella)
### 🐞 Bugfixes
* fix(paywalls): show localized free price for web paywall trials (#1182) via Burdock (@lburdock)
* Show discount code prices in Web SDK paywalls (#1163) via Burdock (@lburdock)
* Wait for the express checkout buttons to load when forcing wallet methods in stories (#1166) via Burdock (@lburdock)

### 🔄 Other Changes
* chore(deps): bump fastlane from 2.240.0 to 2.240.1 (#1186) via dependabot[bot] (@dependabot[bot])
* chore(deps): bump fastlane-plugin-revenuecat_internal from `fc64a1a` to `9f7a03e` (#1183) via dependabot[bot] (@dependabot[bot])
* chore(deps): bump fastlane-plugin-revenuecat_internal from `6db1da0` to `fc64a1a` (#1180) via dependabot[bot] (@dependabot[bot])
* chore(deps): bump fastlane from 2.239.0 to 2.240.0 (#1176) via dependabot[bot] (@dependabot[bot])

## 1.63.1
## RevenueCatUI SDK
### 🐞 Bugfixes
* Bump @revenuecat/purchases-ui-js to 4.11.1 (#1173) via Rosie Watson (@RosieWatson)

### 🔄 Other Changes
* ci: approve the release hold automatically when the release PR is approved (#1171) via Álvaro Brey (@AlvaroBrey)

## 1.63.0
## RevenueCat SDK
### ✨ New Features
* Cache getOfferings calls for 10 seconds (#1121) via Burdock (@lburdock)

### 🔄 Other Changes
* docs: Link the paywall interaction event reference (#1158) via Álvaro Brey (@AlvaroBrey)

## 1.62.1
## RevenueCat SDK
### 🐞 Bugfixes
* WEB-4685 Show a card decline message for /confirmation-token errors (#1112) via Burdock (@lburdock)
* Display better terms text when the app name is absent (#1139) via Burdock (@lburdock)
### 📦 Dependency Updates
* [AUTOMATIC] purchases-ui-js 4.10.1 => 4.10.2 (#1160) via RevenueCat Git Bot (@RCGitBot)

### 🔄 Other Changes
* Display a better error message when automatic tax is enabled for chec… (#1122) via Burdock (@lburdock)

## 1.62.0
## RevenueCat SDK
### ✨ New Features
* FUN-2346 Paddle package discounts: PricePreview and discountId at checkout (#1143) via Franco Correa (@francocorreasosa)

### 🔄 Other Changes
* fix: Map the server rate-limit error code and carry HTTP status on unknown backend errors (#1154) via Jamie Holwill (@jholwill)

## 1.61.0
## RevenueCat SDK
### ✨ New Features
* feat: internal support for prepared Apple Pay purchases for Stripe Billing (#1124) via Nicola Sacco (@nicfix)
### 🐞 Bugfixes
* chore(deps): bump purchases-ui-js from 4.8.22 to 4.8.25 (#1144) via Drago Crnjac (@popcorn)
### 📦 Dependency Updates
* [AUTOMATIC] purchases-ui-js 4.10.0 => 4.10.1 (#1155) via RevenueCat Git Bot (@RCGitBot)
* [AUTOMATIC] purchases-ui-js 4.9.0 => 4.10.0 (#1153) via RevenueCat Git Bot (@RCGitBot)
* [AUTOMATIC] purchases-ui-js 4.8.25 => 4.9.0 (#1146) via RevenueCat Git Bot (@RCGitBot)

### 🔄 Other Changes
* other: bump to the version that was just published (#1152) via Facundo Menzella (@facumenzella)
* Stop formatting pnpm-lock.yaml (#1147) via Facundo Menzella (@facumenzella)
* Ignore bundler artifacts so the dependency-update lane can run (#1145) via Facundo Menzella (@facumenzella)
* Update unused credit message (#1134) via Burdock (@lburdock)
* chore(deps-dev): bump vitest from 3.2.4 to 4.1.11 (#1135) via dependabot[bot] (@dependabot[bot])

## 1.60.1
## RevenueCat SDK
### 🐞 Bugfixes
* Make express checkout optional (#1123) via Burdock (@lburdock)

### 🔄 Other Changes
* Add Stripe elements loading time logging (#1132) via Burdock (@lburdock)

## 1.60.0
## RevenueCat SDK
### ✨ New Features
* feat(paywalls): Add onInteraction to PaywallListener (#1109) via Álvaro Brey (@AlvaroBrey)

### 🔄 Other Changes
* chore(deps): bump fastlane from 2.238.0 to 2.239.0 (#1129) via dependabot[bot] (@dependabot[bot])
* Add dependency-update action to bump purchases-ui-js (#1128) via Facundo Menzella (@facumenzella)

## 1.59.0
## RevenueCat SDK
### ✨ New Features
* Bump purchases-ui-js to 4.8.22 (#1126) via Facundo Menzella (@facumenzella)
### 🐞 Bugfixes
* fix(paddle): localize hardcoded strings in the inline checkout (#1125) via Roger Solé (@rogersole)
* fix: send X-Is-Sandbox header when using a Test Store API key (#1120) via Álvaro Brey (@AlvaroBrey)

### 🔄 Other Changes
* ci: bump external PR notifications workflow to v8 (#1119) via Álvaro Brey (@AlvaroBrey)
* ci: notify external PRs feed on PRs from outside the org (#1118) via Álvaro Brey (@AlvaroBrey)

## 1.58.0
## RevenueCat SDK
### ✨ New Features
* Return billing email on PurchaseResult (#1104) via Franco Correa (@francocorreasosa)
### 🐞 Bugfixes
* Fix Apple Pay presentation for paid introductory offers (#1059) via Nicola Sacco (@nicfix)

## RevenueCatUI SDK
### ✨ New Features
* DX-999 | bump purchases-ui-js version to 4.8.21 (#1115) via Sufi Gaffar (@sufigaffar)

## 1.57.0
## RevenueCat SDK
### ✨ New Features
* PWENG-229 Thread PaywallContext packages from presentPaywall (#1098) via Franco Correa (@francocorreasosa)

## 1.56.0
## RevenueCat SDK
### ✨ New Features
* [WEB-4653] Forward external purchase token IDs to checkout (#1106) via Nicola Sacco (@nicfix)
### 📦 Dependency Updates
* chore: bumped vite and axios versions in the demo app (#1108) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* Support Stripe app product upgrades (#1093) via Burdock (@lburdock)
* Skip stale real tax e2e until 2026-10-31 (#1107) via Franco Correa (@francocorreasosa)

## 1.55.0
## RevenueCat SDK
### ✨ New Features
* feat(paddle): forward discountCode to Paddle Checkout (#1102) via Víctor Ferrer García (@vicfergar)
* feat: add trackCustomPaywallImpression() function (#1092) via Will Taylor (@fire-at-will)

### 🔄 Other Changes
* Product-change checkout tweaks (#1100) via James O'Donnell (@james-od)
* chore(deps): bump fastlane-plugin-revenuecat_internal from `7dd9ab9` to `6db1da0` (#1101) via dependabot[bot] (@dependabot[bot])

## 1.54.0
## RevenueCat SDK
### ✨ New Features
* feat(singular): add $singularDeviceId reserved customer attribute (#1080) via Guillem Corominas (@guillemcorominas)
* [EXTERNAL] Allow Paddle checkout settings to carry non-boolean values (#1077) via @alepacheco (#1079) via James O'Donnell (@james-od)

### 🔄 Other Changes
* Support unused credit copy on the upgrade checkout UI (#1084) via Burdock (@lburdock)
* chore: drop the unused api-extractor doc model (#1085) via Álvaro Brey (@AlvaroBrey)
* Adopt shared Renovate config (#1078) via Álvaro Brey (@AlvaroBrey)
* Update sdks-common-config orb to v4.6.1 (#1076) via Antonio Pallares (@ajpallares)
* chore: drop unused npm deps (#1069) via Nihal Gonsalves (@nihalgonsalves)
* ci: enable turbosnap (#1070) via Nihal Gonsalves (@nihalgonsalves)

## 1.53.1
## RevenueCat SDK
### 🐞 Bugfixes
* "No Offering" placement not returning null (#1066) via Guilherme (@GuilhermeMota93)

## RevenueCatUI SDK
### 🐞 Bugfixes
* WFL-486 | Make sure custom variable overrides are taken into accounts (#1067) via Rosie Watson (@RosieWatson)

### 🔄 Other Changes
* chore(deps): bump fastlane-plugin-revenuecat_internal from `7fbbe66` to `7dd9ab9` (#1064) via dependabot[bot] (@dependabot[bot])

## 1.53.0
## RevenueCat SDK
### ✨ New Features
* WEB-4597 Allow runtime purchase appearance overrides (#1054) via Nicola Sacco (@nicfix)
* Paddle Metadata (#1055) via HaleyRevcat (@HaleyRevcat)

### 🔄 Other Changes
* chore(deps): bump fastlane from 2.237.0 to 2.238.0 (#1056) via dependabot[bot] (@dependabot[bot])

## 1.52.3
## RevenueCat SDK
### 🐞 Bugfixes
* WEB-4553 Expose the alternative redemption redirect URL (#1049) via Nicola Sacco (@nicfix)

## 1.52.2
## RevenueCat SDK
### 🐞 Bugfixes
* Block multiple purchase inits (#1045) via James O'Donnell (@james-od)

### 🔄 Other Changes
* [WEB-4530] Improved product change checkout (#1042) via James O'Donnell (@james-od)

## 1.52.1
## RevenueCat SDK
### 🐞 Bugfixes
* [WEB-4590] Scope placement product fetches to resolved offerings (#1041) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* [WEB-4582] Demo page for product change from paywall (#1036) via James O'Donnell (@james-od)
* [WEB-4571] Fold sub-change checkout into /start and /complete (#1029) via James O'Donnell (@james-od)

## 1.52.0
## RevenueCat SDK
### ✨ New Features
* feat(paddle): apply configurable Paddle checkout settings (WST-912) (#1027) via Roger Solé (@rogersole)
### 🐞 Bugfixes
* fix(paddle): count the next charge date from the intro/trial phase (#1032) via Roger Solé (@rogersole)

### 🔄 Other Changes
* chore(deps): bump fastlane-plugin-revenuecat_internal from `b4e1e7f` to `7fbbe66` (#1034) via dependabot[bot] (@dependabot[bot])

## 1.51.2
## RevenueCat SDK
### 🐞 Bugfixes
* fix(paywalls): pass infoPerPackage when mounting Workflow (#1026) via Franco Correa (@francocorreasosa)
### 📦 Dependency Updates
* chore: bump purchases-ui-js to 4.8.16 (#1030) via Franco Correa (@francocorreasosa)

## 1.51.1
## RevenueCat SDK
### 🐞 Bugfixes
* Fix checkout consent checkbox sizing (#1007) via Nicola Sacco (@nicfix)
* [EXTERNAL] fix: align normalized prices with native SDKs (#1014) contributed by @luciemdx (#1015) via Toni Rico (@tonidero)

### 🔄 Other Changes
* [WEB-4567] Support subId and/or prodId for subscription changes (#1025) via James O'Donnell (@james-od)
* chore(deps): bump fastlane-plugin-revenuecat_internal from `dd577ee` to `b4e1e7f` (#1021) via dependabot[bot] (@dependabot[bot])
* chore(deps): bump danger from 9.6.0 to 9.6.1 (#1016) via dependabot[bot] (@dependabot[bot])
* [WEB-4545] Improved product changes API (#1008) via James O'Donnell (@james-od)
* chore(deps): bump fastlane-plugin-revenuecat_internal from `3421c88` to `dd577ee` (#1009) via dependabot[bot] (@dependabot[bot])

## 1.51.0
## RevenueCat SDK
### ✨ New Features
* feat(checkout): show custom legal footer (#997) via Nicola Sacco (@nicfix)

## 1.50.0
## RevenueCat SDK
### ✨ New Features
* WFL-384 | Enable support for multipage paywalls (#1004) via Rosie Watson (@RosieWatson)
* [WEB-4522] Upgrade checkout UI (#996) via James O'Donnell (@james-od)

## 1.49.1
## RevenueCat SDK
### 🐞 Bugfixes
* fix: Extend web billing operation polling timeout (#1002) via Nicola Sacco (@nicfix)
* Fix unbounded product detail request URLs (#998) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* chore(deps): bump fastlane-plugin-revenuecat_internal from `d392939` to `3421c88` (#1000) via dependabot[bot] (@dependabot[bot])
* Setup mise for Node and Ruby (#994) via Álvaro Brey (@AlvaroBrey)

## 1.49.0
## RevenueCat SDK
### ✨ New Features
* [WEB-4507] Fall back to the app-config terms URL in checkout (#992) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* chore(deps): bump fastlane-plugin-revenuecat_internal from `b52fca5` to `d392939` (#993) via dependabot[bot] (@dependabot[bot])

## 1.48.1
### 🔄 Other Changes
* feat: forward funnel url parameters on checkout start (#985) via Patrick Rills (@patrickrills)

## 1.48.0
## RevenueCat SDK
### ✨ New Features
* [WEB-4481] Support consent checkbox at checkout (#979) via James O'Donnell (@james-od)
### 📦 Dependency Updates
* chore: bump purchases-ui-js to 4.8.11 (#987) via Jamie Holwill (@jholwill)

### 🔄 Other Changes
* chore(deps): bump fastlane-plugin-revenuecat_internal from `9b928b6` to `b52fca5` (#984) via dependabot[bot] (@dependabot[bot])
* chore(deps): bump fastlane-plugin-revenuecat_internal from `dab6765` to `9b928b6` (#980) via dependabot[bot] (@dependabot[bot])
* ci: bump sdks-common-config orb to 4.5.0 (#978) via Antonio Pallares (@ajpallares)

## 1.47.3
## RevenueCat SDK
### 📦 Dependency Updates
* chore: bump purchases-ui-js to 4.8.6 (#974) via Jamie Holwill (@jholwill)

## 1.47.2
## RevenueCat SDK
### 🐞 Bugfixes
* Bumping purchases-ui-js to the latest version (#969) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* chore(deps): bump fastlane from 2.236.1 to 2.237.0 (#971) via dependabot[bot] (@dependabot[bot])

## 1.47.1
## RevenueCat SDK
### 🐞 Bugfixes
* [WEB-4448] Track correct package after purchase (#968) via James O'Donnell (@james-od)

## 1.47.0
## RevenueCat SDK
### ✨ New Features
* [WEB-4434] feat: collect full billing address for tax-relevant countries (#960) via Víctor Ferrer García (@vicfergar)
* [WEB-4425] Use branding settings logo in apple pay sheet (#959) via James O'Donnell (@james-od)
* [WEB-4322] feat(stripe): Collect and send the full billing address for tax calculation (#953) via Víctor Ferrer García (@vicfergar)
* Expose autoResumeDate on SubscriptionInfo (#957) via Álvaro Brey (@AlvaroBrey)
### 🐞 Bugfixes
* Fix webbilling-demo trial badge to format every trial duration (#955) via Volodymyr Kartavyi (@vkartaviy)

### 🔄 Other Changes
* chore(deps): bump danger from 9.5.3 to 9.6.0 (#965) via dependabot[bot] (@dependabot[bot])
* chore(deps): bump fastlane-plugin-revenuecat_internal from `d911a06` to `dab6765` (#964) via dependabot[bot] (@dependabot[bot])
* WFL-382 | Include tracking for workflows (#963) via Rosie Watson (@RosieWatson)
* chore(deps): bump concurrent-ruby from 1.3.5 to 1.3.7 (#946) via dependabot[bot] (@dependabot[bot])
* chore(deps): bump faraday from 1.10.5 to 1.10.6 (#958) via dependabot[bot] (@dependabot[bot])
* chore: add CODEOWNERS (#961) via Álvaro Brey (@AlvaroBrey)
* chore(deps): bump fastlane from 2.232.1 to 2.236.1 (#936) via dependabot[bot] (@dependabot[bot])
* WFL-377 | Make it easier to test web paywalls (#956) via Rosie Watson (@RosieWatson)

## 1.46.0
## RevenueCat SDK
### ✨ New Features
* WEB-4012 Add checkout back button visibility flag (#951) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* WEB-4366: Add billing CTA text color override (#912) via Ed Shelley (@MrEdwardo)

## 1.45.0
## RevenueCat SDK
### ✨ New Features
* Expose express purchase button API (#948) via Nicola Sacco (@nicfix)
### 🐞 Bugfixes
* fix(stripe): show app name in express checkout (#949) via Nicola Sacco (@nicfix)

## 1.44.0
## RevenueCat SDK
### 🐞 Bugfixes
* Show correctly discounted price in footer (#894) via Burdock (@lburdock)

## 1.43.1
## RevenueCat SDK
### 🐞 Bugfixes
* fix(purchases-js): use default product background for Stripe Billing (#944) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* Bump sdks-common-config orb to 4.1.0 (#943) via Álvaro Brey (@AlvaroBrey)
* feat: send paywallSessionId in checkout/start (#939) via Deema AlShamaa (@dalshamaa)
* Migrate update_error_codes to the outputs parameter (#942) via Álvaro Brey (@AlvaroBrey)
* Update sdks-common-config orb to 3.21.2 (#941) via Antonio Pallares (@ajpallares)
* chore: Add 3-day Dependabot cooldown, excluding fastlane plugin (#934) via Toni Rico (@tonidero)

## 1.43.0
## RevenueCat SDK
### ✨ New Features
* Add Slovenian support for paywalls (#932) via Monika Mateska (@MonikaMateska)
* [WEB-4279] Discount line items in native wallets (#905) via James O'Donnell (@james-od)

## RevenueCatUI SDK
### ✨ New Features
* WFL-217 | Add support for workflows endpoints (#913) via Rosie Watson (@RosieWatson)

### 🔄 Other Changes
* [AUTOMATIC] Update generated error codes (#931) via RevenueCat Git Bot (@RCGitBot)
* Danger: block manual edits to generated error codes (#930) via Álvaro Brey (@AlvaroBrey)
* Add update-error-codes workflow (#926) via Álvaro Brey (@AlvaroBrey)
* test(e2e): add full Paddle E2E coverage to webbilling-demo (WST-564) (#925) via Roger Solé (@rogersole)

## 1.42.4
## RevenueCat SDK
### 🐞 Bugfixes
* feat: expose Purchases.buildInfoPerPackage for workflows (#921) via Franco Correa (@francocorreasosa)

### 🔄 Other Changes
* Adopt generated error codes (#915) via Álvaro Brey (@AlvaroBrey)

## 1.42.3
## RevenueCat SDK
### 🐞 Bugfixes
* fix: waiting after filling the credit card form to make sure that all the animations are done (#908) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* test(purchases-js): cover paywall customerEmail checkout flows (#914) via Nicola Sacco (@nicfix)
* feat(paddle): gate inline checkout behind per-project backend flag (WST-700) (#911) via Roger Solé (@rogersole)
* feat(paddle): map branding to inline checkout theme (WST-567 PR 4) (#899) via Roger Solé (@rogersole)
* feat(paddle): inline checkout processing state after completion (WST-567 PR 3) (#898) via Roger Solé (@rogersole)
* feat(paddle): inline checkout support at the service layer (WST-567 PR 1) (#896) via Roger Solé (@rogersole)

## 1.42.2
## RevenueCat SDK
### 🐞 Bugfixes
* chore: bump @stripe/stripe-js to v9 (dahlia) (#907) via Volodymyr Kartavyi (@vkartaviy)

## 1.42.1
## RevenueCat SDK
### 🐞 Bugfixes
* Bump purchases-ui-js to 4.7.2 (#902) via Monika Mateska (@MonikaMateska)

## 1.42.0
## RevenueCat SDK
### ✨ New Features
* Add presented offering context to paywall events (#818) via Rick (@rickvdl)
### 🐞 Bugfixes
* [WEB-4304] fix: Force billing address collection in Express Checkout element (#891) via Víctor Ferrer García (@vicfergar)

### 🔄 Other Changes
* Bump jwt from 2.10.2 to 2.10.3 (#895) via dependabot[bot] (@dependabot[bot])

## 1.41.2
## RevenueCat SDK
### 🐞 Bugfixes
* [WEB-4282] Hide "Total excluding tax" when no tax (#886) via James O'Donnell (@james-od)
* fix: fall back to fallback_offering_id when offering_ids_by_placement is omitted (#885) via Tarek M. Ben Lechhab (@bilqisium)
* Fix: Asterisks in markdown — Update purchases-ui-js (#887) via Jacob Rakidzich (@JZDesign)

## 1.41.1
## RevenueCat SDK
### 🐞 Bugfixes
* Migrated to using stripe pure (#882) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* FUN-2196: Add attribution metadata input channel to purchases.purchase() (#875) via Jamie Holwill (@jholwill)

## 1.41.0
## RevenueCat SDK
### ✨ New Features
* [WEB-3760] Terms copy for discounts (#879) via James O'Donnell (@james-od)
* [WEB-4224] Simplify checkout refresh after applying code (#865) via James O'Donnell (@james-od)

### 🔄 Other Changes
* [WST-609] Add Stripe day-unit trial coverage for paywall variables (#874) via Volodymyr Kartavyi (@vkartaviy)

## 1.40.0
## RevenueCat SDK
### ✨ New Features
* Bump purchases-ui-js to 4.5.1 (#872) via Franco Correa (@francocorreasosa)

## 1.39.1
## RevenueCatUI SDK
### 🐞 Bugfixes
* Paywalls | Update purchases-ui-js to support visibility from custom variables w/tests (#870) via Rosie Watson (@RosieWatson)

## 1.39.0
## RevenueCat SDK
### ✨ New Features
* Add galaxy store to Store type (#866) via Toni Rico (@tonidero)
### 🐞 Bugfixes
* Add displayName and price to SubscriptionInfo (#868) via andsolleiro (@andsolleiro)
* [WEB-3962] Show discount percentage and duration at checkout (#863) via James O'Donnell (@james-od)

## 1.38.0
### 🔄 Other Changes
* Handle background safe area colors via purchases-ui-js@4.1.0 (#860) via Jamie Holwill (@jholwill)

## 1.37.0
## RevenueCat SDK
### ✨ New Features
* Add express checkout theme support (#861) via Marek Dabek (@marek-dabek)
* Add `productPlanIdentifier` to `SubscriptionInfo` (#859) via Toni Rico (@tonidero)
* [WEB-4171] Discount input (#849) via James O'Donnell (@james-od)
* feat: Add PaywallListener for purchase lifecycle callbacks (#804) via Toni Rico (@tonidero)

### 🔄 Other Changes
* Docs: local dev linking for @revenuecat/purchases-ui-js (#850) via Monika Mateska (@MonikaMateska)
* Track paywall component interaction events (#837) via Jacob Rakidzich (@JZDesign)

## 1.36.0
## RevenueCat SDK
### ✨ New Features
* [WEB-4179] Add public paywall availability to offerings (#852) via Nicola Sacco (@nicfix)
### 🐞 Bugfixes
* Bump purchases-ui-js to 3.12.0 (#855) via Franco Correa (@francocorreasosa)

## 1.35.1
## RevenueCat SDK
### 📦 Dependency Updates
* Bump purchases-ui-js version (#851) via Marek Dabek (@marek-dabek)

## 1.35.0
## RevenueCat SDK
### 📦 Dependency Updates
* Bump purchases-ui-js version (#851) via Marek Dabek (@marek-dabek)

## 1.35.0
## RevenueCat SDK
### ✨ New Features
* [WEB-3965] Fix offer variables in paywalls (#846) via James O'Donnell (@james-od)

### 🔄 Other Changes
* Guard against accidental version bumps outside release branches (#847) via Toni Rico (@tonidero)

## 1.34.0
## RevenueCatUI SDK
### ✨ New Features
* WFL-26 | Bump purchases-ui-js to add support for header component (#841) via Rosie Watson (@RosieWatson)
### 🐞 Bugfixes
* Bump purchases-ui-js to 3.11.1 (#843) via Franco Correa (@francocorreasosa)

### 🔄 Other Changes
* Only preload Stripe module for Stripe-based API keys (#844) via Toni Rico (@tonidero)

## 1.33.0
## RevenueCat SDK
### ✨ New Features
* FUN-2156: Update purchases-js to support new onCompleteWorkflowNavigate param (#838) via Franco Correa (@francocorreasosa)

### 🔄 Other Changes
* FUN-2085: Pass attribution metadata through purchase results (#827) via Jamie Holwill (@jholwill)
* Bump fastlane-plugin-revenuecat_internal (#834) via Antonio Pallares (@ajpallares)

## 1.32.0
## RevenueCat SDK
### ✨ New Features
* Pass checkout locale to /checkout/start (#826) via Volodymyr Kartavyi (@vkartaviy)

### 🔄 Other Changes
* Fix for package.json version that drifted from .version file (#835) via Nicola Sacco (@nicfix)

## 1.31.0
## RevenueCat SDK
### ✨ New Features
* WEB-3903: Stripe Checkout branding support (#828) via Nicola Sacco (@nicfix)

## RevenueCatUI SDK
### ✨ New Features
* PW-1201 | Bump `purchases-ui-js` package to enable promo text overrides for discounts (#832) via Rosie Watson (@RosieWatson)

### 🔄 Other Changes
* Refactor checkoutStart/postCheckoutStart to use params objects (#825) via Volodymyr Kartavyi (@vkartaviy)
* Fix package.json to reflect correct version (#824) via Toni Rico (@tonidero)
* Merge release PR after deploy (#812) via Antonio Pallares (@ajpallares)

## 1.30.0
## RevenueCat SDK
### ✨ New Features
* Refactor wallet button renderer (#810) via Marek Dabek (@marek-dabek)
### 🐞 Bugfixes
* Add font-family to simulated store modal (#809) via Perttu (@plahteenlahti)
* Fix price-per-period rounding to floor instead of round-half-up (#807) via Dan Pannasch (@dpannasch)

### 🔄 Other Changes
* Require PR approval before release tagging (#811) via Antonio Pallares (@ajpallares)
* PW-1121 | Add paywall events (impression, close, cancel) (#806) via Drago Crnjac (@popcorn)

## 1.29.0
## RevenueCat SDK
### ✨ New Features
* WEB-3784: Add Stripe Checkout for internal testing - coming soon (#768) via Nicola Sacco (@nicfix)
* Add storeLoadTime flag to defer store module loading (#796) via Toni Rico (@tonidero)

## RevenueCatUI SDK
### ✨ New Features
* PW-874 | Support visibility overrides (#801) via Rosie Watson (@RosieWatson)

## 1.28.0
## RevenueCat SDK
### ✨ New Features
* feat(paywalls): PW-987 add support for Custom Variables (#783) via Azat Valiev (@azvaliev)
### 🐞 Bugfixes
* Fix relative discount calculation to exclude non-subscription packages (#786) via Tarek M. Ben Lechhab (@bilqisium)

## RevenueCatUI SDK
### ✨ New Features
* PW-1097 | Add support for number and boolean Custom Variables (#797) via Rosie Watson (@RosieWatson)

### 🔄 Other Changes
* Send `paywall_id` to server when starting a checkout session (#750) via Toni Rico (@tonidero)
* Delay stripe import until SDK configuration (#765) via Toni Rico (@tonidero)

## 1.27.0
### 🔄 Other Changes
* Update sdks-common-config orb to 3.13.0 (#794) via Cesar de la Vega (@vegaro)
* [EXTERNAL] chore: update linking docs to pnpm by @candrepa1  (#791) (#793) via Nicola Sacco (@nicfix)

## 1.26.4
### 🔄 Other Changes
* Allow httpConfig to set the eventsURL destination (#769) via Jamie Holwill (@jholwill)
* [WEB-3797] feat: Add discount code support to product/offerings fetch (experimental) (#785) via Víctor Ferrer García (@vicfergar)
* Adding support for the new discount fields returned by khepri (#782) via Nicola Sacco (@nicfix)

## 1.26.3
## RevenueCat SDK
### 🐞 Bugfixes
* [WEB-3781] simplify discounts aproach v2 (#773) via James O'Donnell (@james-od)

### 🔄 Other Changes
* Fix purchase flow e2e tests (#777) via James O'Donnell (@james-od)

## 1.26.2
## RevenueCat SDK
### 🐞 Bugfixes
* Fixed an issue with scrolling in chrome. (#775) via Nicola Sacco (@nicfix)

## 1.26.1
### 🔄 Other Changes
* Bump purchases-ui-js package to 3.7.1 (#764) via Jamie Holwill (@jholwill)
* Bump fastlane-plugin-revenuecat_internal from `e6454e3` to `afc9219` (#761) via dependabot[bot] (@dependabot[bot])

## 1.26.0
## RevenueCat SDK
### ✨ New Features
* Add discounts (#752) via Burdock (@lburdock)

### 🔄 Other Changes
* Bump fastlane from 2.231.1 to 2.232.1 (#757) via dependabot[bot] (@dependabot[bot])
* docs: add onBack callback example (#756) via Nicola Sacco (@nicfix)

## 1.25.1
## RevenueCat SDK
### 🐞 Bugfixes
* Enable explicit client flushing of pending events (#747) via Jamie Holwill (@jholwill)
### 📦 Dependency Updates
* Bump purchases-ui-js to 3.7.0 (#753) via Jamie Holwill (@jholwill)

### 🔄 Other Changes
* Add discount translations (#751) via Burdock (@lburdock)
* Improve fixtures for stories (#746) via Burdock (@lburdock)
* Fix hot reloading (#743) via Burdock (@lburdock)

## 1.25.0
## RevenueCat SDK
### ✨ New Features
* Enable overriding of trace_id on Purchases instantiation (#742) via Jamie Holwill (@jholwill)
* WEB-3627: Exposing the management url in the single subscriptions by product id (#727) via Nicola Sacco (@nicfix)
### 🐞 Bugfixes
* Web 3521: Allow multiple express purchase buttons to be rendered (#737) via Nicola Sacco (@nicfix)
### 📦 Dependency Updates
* Bump dependencies (#740) via James O'Donnell (@james-od)

## 1.24.3
## RevenueCat SDK
### 🐞 Bugfixes
* Web 3663: Fix showing text for intro offers also when only trials are defined in Paywalls (#734) via Nicola Sacco (@nicfix)

## 1.24.2
## RevenueCat SDK
### 🐞 Bugfixes
* Fix errors when running in non-browser environment (#732) via Toni Rico (@tonidero)

### 🔄 Other Changes
* Bump fastlane from 2.230.0 to 2.231.0 (#725) via dependabot[bot] (@dependabot[bot])
* Remove unnecessary min release age exclusions (#721) via James O'Donnell (@james-od)

## 1.24.1
## RevenueCat SDK
### 🐞 Bugfixes
* Update svelte to fix CVE (#719) via James O'Donnell (@james-od)

## 1.24.0
## RevenueCat SDK
### 🐞 Bugfixes
* Properly close paywall when no target element is given (#717) via Toni Rico (@tonidero)

## 1.23.1
### 🔄 Other Changes
* Internal export for variablesPerPackage (#714) via James O'Donnell (@james-od)
* Redemption links tester (#713) via Nicola Sacco (@nicfix)
* Bump fastlane-plugin-revenuecat_internal from `76a3a08` to `e6454e3` (#708) via dependabot[bot] (@dependabot[bot])

## 1.23.0
## RevenueCat SDK
### ✨ New Features
* Updated purchases-ui-js to support the Express Checkout stack properties (#705) via Nicola Sacco (@nicfix)
* Express purchase button support in paywalls (#704) via Nicola Sacco (@nicfix)
### 🐞 Bugfixes
* Removed the useExpressPurchaseButtons parameter since not an explicit component is required for that (#706) via Nicola Sacco (@nicfix)

## 1.22.1
## RevenueCat SDK
### 🐞 Bugfixes
* Bump purchases-ui-js to 3.5.2 (#701) via Franco Correa (@francocorreasosa)

### 🔄 Other Changes
* Bump fastlane from 2.229.1 to 2.230.0 (#699) via dependabot[bot] (@dependabot[bot])

## 1.22.0
## RevenueCat SDK
### ✨ New Features
* Return the selected package when purchasing from Paywall (#697) via Nicola Sacco (@nicfix)

## 1.21.1
## RevenueCat SDK
### 🐞 Bugfixes
* [WEB-3575] Fix unmount not a function (#693) via James O'Donnell (@james-od)
* Fix package change in Express Purchase Buttons (#689) via Nicola Sacco (@nicfix)

## 1.21.0
## RevenueCat SDK
### ✨ New Features
* [WEB-3429] Make close buttons conditional (#690) via James O'Donnell (@james-od)
### 🐞 Bugfixes
* WEB-3460: Events handling for ExpressPurchaseButton (#681) via Nicola Sacco (@nicfix)

## 1.20.1
## RevenueCat SDK
### 🐞 Bugfixes
* Web 3459: Connect the loader from purchases-ui-js (#685) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* Bump fastlane-plugin-revenuecat_internal from `efca663` to `76a3a08` (#687) via dependabot[bot] (@dependabot[bot])

## 1.20.0
## RevenueCat SDK
### ✨ New Features
* Add stepId parameter to purchase flow tracking (#682) via Elena Pérez Rioja (@elenaperezrioja)
### 🐞 Bugfixes
* Update the copy for the Paddle success screen button (#684) via Burdock (@lburdock)
* Reject with UserCancelledError when the user closes the Paddle payment modal (#679) via Burdock (@lburdock)
* Web 3458: Avoid mount/unmount of ExpressPurchaseButton when changing package in the paywall. (#675) via Nicola Sacco (@nicfix)

## 1.19.0
## RevenueCat SDK
### ✨ New Features
* Web 3380 add paddle (#662) via Burdock (@lburdock)
### 🐞 Bugfixes
* Fix the deploy-demo ci step (#677) via Burdock (@lburdock)
* Normalize locale tags for Intl and Stripe (#674) via Nicola Sacco (@nicfix)
### 📦 Dependency Updates
* Migrate to PNPM (#669) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* WEB-3461: Add presentExpressPurchaseButton internal method (#665) via Nicola Sacco (@nicfix)

## 1.18.4
### 🔄 Other Changes
* [WEB-3466] feat: Add `forceEnableWalletMethods` internal config-flag to force the display of Apple Pay and Google Pay buttons (#666) via Víctor Ferrer García (@vicfergar)
* Bump fastlane from 2.229.0 to 2.229.1 (#664) via dependabot[bot] (@dependabot[bot])
* Bump fastlane-plugin-revenuecat_internal from `9f78bb9` to `efca663` (#660) via dependabot[bot] (@dependabot[bot])
* Bump fastlane from 2.228.0 to 2.229.0 (#661) via dependabot[bot] (@dependabot[bot])
* Bump js-yaml from 4.1.0 to 4.1.1 (#652) via dependabot[bot] (@dependabot[bot])
* Bump js-yaml from 4.1.0 to 4.1.1 in /examples/webbilling-demo (#657) via dependabot[bot] (@dependabot[bot])
* Bump fastlane-plugin-revenuecat_internal from `1e3e3fd` to `9f78bb9` (#653) via dependabot[bot] (@dependabot[bot])

## 1.18.3
## RevenueCat SDK
### 🐞 Bugfixes
* Fix `identifyUser` wasCreated (#654) via Toni Rico (@tonidero)

### 🔄 Other Changes
* Add workflowIdentifier to PresentedOfferingContext interface (#651) via Elena Pérez Rioja (@elenaperezrioja)
* Add context workflow identifier support (#649) via Nicola Sacco (@nicfix)

## 1.18.2
## RevenueCat SDK
### 🐞 Bugfixes
* WEB-3408: Add Overlay background when renderPaywall is called with no targetElement. (#648) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* Bump fastlane-plugin-revenuecat_internal from `25c7fb8` to `1e3e3fd` (#646) via dependabot[bot] (@dependabot[bot])

## 1.18.1
## RevenueCat SDK
### 🐞 Bugfixes
* Fixing locale mismatch when the paywall does not support a locale supported by the SDK. (#640) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* Add internal terms link to checkout footer (#643) via Nicola Sacco (@nicfix)

## 1.18.0
## RevenueCat SDK
### ✨ New Features
* WEB-3390: presentPaywall method. (#637) via Nicola Sacco (@nicfix)
### 🐞 Bugfixes
* WEB-3392: Making offering an optional parameter for presentPaywall (#639) via Nicola Sacco (@nicfix)
* WEB-3390: Docs follow-up (#638) via Nicola Sacco (@nicfix)

## 1.17.1
## RevenueCat SDK
### 🐞 Bugfixes
* MON-1420: Populating information about the package offers to pass them to the Paywall  (#635) via Nicola Sacco (@nicfix)
* Add trial and intro variables (#634) via Marek Dabek (@marek-dabek)
* Add period and price variables (#632) via Marek Dabek (@marek-dabek)

### 🔄 Other Changes
* Simplified the creation of fixtures for paywall variables tests. (#631) via Nicola Sacco (@nicfix)
* Bump playwright and @playwright/test in /examples/webbilling-demo (#628) via dependabot[bot] (@dependabot[bot])

## 1.17.0
## RevenueCat SDK
### ✨ New Features
* Add `identifyUser` experimental function (#614) via Toni Rico (@tonidero)

## 1.16.1
## RevenueCat SDK
### 🐞 Bugfixes
* Removed "off" from all "X% off" localization labels (#625) via Nicola Sacco (@nicfix)

## 1.16.0
## RevenueCat SDK
### 🐞 Bugfixes
* Add support for existing production variable names (#599) via Franco Correa (@francocorreasosa)

### 🔄 Other Changes
* Bumped purchases-ui-js to v2.0.6 (#622) via Nicola Sacco (@nicfix)
* Bump fastlane-plugin-revenuecat_internal from `3f7fffc` to `25c7fb8` (#621) via dependabot[bot] (@dependabot[bot])

## 1.15.0
## RevenueCat SDK
### ✨ New Features
* Add support for Test Store (#608) via Toni Rico (@tonidero)

### 🔄 Other Changes
* Add `TestStoreSimulatedPurchaseError` error code for test store simulated errors (#613) via Toni Rico (@tonidero)

## 1.14.3
## RevenueCat SDK
### 🐞 Bugfixes
* Fix copy for single occurence of periodUnit (#611) via James O'Donnell (@james-od)

### 🔄 Other Changes
* Updated to the latest version of purchases-ui-js (#618) via Nicola Sacco (@nicfix)
* Bump fastlane-plugin-revenuecat_internal from `7508f17` to `3f7fffc` (#617) via dependabot[bot] (@dependabot[bot])

## 1.14.2
### 🔄 Other Changes
* Bumped purchases-ui-js to the latest version (#615) via Nicola Sacco (@nicfix)

## 1.14.1
## RevenueCat SDK
### 🐞 Bugfixes
* Fix errors tracking events in non-browsers environments (#609) via Toni Rico (@tonidero)

### 🔄 Other Changes
* Hooking up the new data needed for the paywalls component (#606) via Nicola Sacco (@nicfix)
* Bump fastlane-plugin-revenuecat_internal from `1593f78` to `7508f17` (#604) via dependabot[bot] (@dependabot[bot])
* Bump fastlane-plugin-revenuecat_internal from `a6dc551` to `1593f78` (#603) via dependabot[bot] (@dependabot[bot])
* Bump rexml from 3.4.1 to 3.4.2 (#598) via dependabot[bot] (@dependabot[bot])
* Bump vite from 6.2.6 to 6.3.5 (#469) via dependabot[bot] (@dependabot[bot])
* Bump fastlane-plugin-revenuecat_internal from `7d97553` to `a6dc551` (#596) via dependabot[bot] (@dependabot[bot])

## 1.14.0
## RevenueCat SDK
### ✨ New Features
* Add custom log handler support (#589) via Antonio Borrero Granell (@antoniobg)
### 🐞 Bugfixes
* Fix paywall types (#590) via Marek Dabek (@marek-dabek)

### 🔄 Other Changes
* Use purchases-ui-js v2.0.2 (#591) via Marek Dabek (@marek-dabek)
* Fail posting simulated receipt if not using test api key (#587) via Toni Rico (@tonidero)

## 1.13.2
## RevenueCat SDK
### 🐞 Bugfixes
* Fix Expo Go compatibility (#585) via Toni Rico (@tonidero)

### 🔄 Other Changes
* Add `currency` property to simulated store post receipt (#584) via Toni Rico (@tonidero)

## 1.13.1
## RevenueCat SDK
### 🐞 Bugfixes
* Remove Log Message that Creates Corrupted UMD Files (#581) via Will Taylor (@fire-at-will)

## 1.13.0
## RevenueCat SDK
### ✨ New Features
* Add Virtual Currency Functionality (#573) via Will Taylor (@fire-at-will)
* [WEB-2865] Feedback loops for checkout and WPL (#575) via James O'Donnell (@james-od)

### 🔄 Other Changes
* [WEB-2778] Add tax breakdown support to checkout tax responses and examples (#570) via Antonio Borrero Granell (@antoniobg)
* Add internal API to postSimulatedStoreReceipt (#561) via Toni Rico (@tonidero)
* Add getVirtualCurrencies backend network request (#569) via Will Taylor (@fire-at-will)

## 1.12.1
### 🔄 Other Changes
* chore: Paddle Support Limitation and API Key Restriction (#566) via Víctor Ferrer García (@vicfergar)

## 1.12.0
## RevenueCat SDK
### ✨ New Features
* [WEB-2792] Add convenience accessors for easier pricing phase access (#564) via Antonio Borrero Granell (@antoniobg)
### 🐞 Bugfixes
* [WEB-2928] Refactor subscription terms handling and improve localization keys (#562) via Antonio Borrero Granell (@antoniobg)

### 🔄 Other Changes
* Rename `TestStore` to `SimulatedStore` (#563) via Toni Rico (@tonidero)
* Support test store (#560) via Toni Rico (@tonidero)

## 1.11.1
## RevenueCat SDK
### 🐞 Bugfixes
* [WEB-2874][WEB-2871] Secure checkout copy changes (#555) via Antonio Borrero Granell (@antoniobg)
* [WEB-2873] Update product information text for intro offers (#556) via Antonio Borrero Granell (@antoniobg)
* feat: refactor purchase options and update payment terms across all localizations (#554) via Víctor Ferrer García (@vicfergar)

### 🔄 Other Changes
* Bump form-data from 4.0.3 to 4.0.4 in /examples/webbilling-demo (#558) via dependabot[bot] (@dependabot[bot])
* Add initial support Test store API keys (#553) via Toni Rico (@tonidero)
* Bump nokogiri from 1.18.8 to 1.18.9 (#552) via dependabot[bot] (@dependabot[bot])
* Bump fastlane-plugin-revenuecat_internal from `4ee8579` to `7d97553` (#533) via dependabot[bot] (@dependabot[bot])
* Bump fastlane from 2.227.2 to 2.228.0 (#527) via dependabot[bot] (@dependabot[bot])
* Bump form-data from 4.0.1 to 4.0.4 (#551) via dependabot[bot] (@dependabot[bot])
* preload stripe again (#542) via Alfonso Embid-Desmet (@alfondotnet)
* From ZD ticket (#549) via Guilherme (@GuilhermeMota93)

## 1.11.0
## RevenueCat SDK
### ✨ New Features
* Add store transaction info to purchase result (#546) via Toni Rico (@tonidero)

## 1.10.0
## RevenueCat SDK
### ✨ New Features
* [WEB-2193] Add Intro Price Support (#536) via Antonio Borrero Granell (@antoniobg)
### 🐞 Bugfixes
* Improve storybook coverage for intro offers payment page (#545) via James O'Donnell (@james-od)

### 🔄 Other Changes
* Bump danger from 9.5.1 to 9.5.3 (#541) via dependabot[bot] (@dependabot[bot])

## 1.9.0
## RevenueCat SDK
### ✨ New Features
* Prefer provided email for wallet payments (#538) via Nicola Sacco (@nicfix)
### 🐞 Bugfixes
* Fixed the package.json to actually use the https config file (#539) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* Mkcert for local wallets (#525) via Nicola Sacco (@nicfix)

## 1.8.0
## RevenueCat SDK
### ✨ New Features
* WEB-2872: Add skipSuccessPage option (#535) via Nicola Sacco (@nicfix)

## 1.7.0
## RevenueCat SDK
### ✨ New Features
* [WEB-2744] Add object-based configuration for Purchases SDK initialization (#530) via Antonio Borrero Granell (@antoniobg)

## 1.6.0
## RevenueCat SDK
### ✨ New Features
* Internally track embedded usages (#531) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* Update footer note to reflect applicable taxes (#529) via Pol Miro (@polmiro)
* Update fixture (#528) via Pol Miro (@polmiro)

## 1.5.3
## RevenueCat SDK
### 🐞 Bugfixes
* Fixed an issue with Apple Pay when the passed date can get outdated between calculation and click (#524) via Nicola Sacco (@nicfix)

## 1.5.2
## RevenueCat SDK
### 🐞 Bugfixes
* Fix customElements not defined error (#522) via James O'Donnell (@james-od)

## 1.5.1
## RevenueCat SDK
### 🐞 Bugfixes
* Added the customization of the stripe checkout element given a subscription option product (#519) via Nicola Sacco (@nicfix)

## 1.5.0
## RevenueCat SDK
### ✨ New Features
* Add `paddle` store (#516) via Will Taylor (@fire-at-will)
### 🐞 Bugfixes
* WEB-2643: Do not show recurrent payment message for one-time purchases (#514) via Nicola Sacco (@nicfix)
* @gezquinndesign: fix: save and apply original inline styles on close (#484) (#505) via Alfonso Embid-Desmet (@alfondotnet)

### 🔄 Other Changes
* Fire CheckoutPaymentFormImpression event only when stripe loaded (#515) via Pol Miro (@polmiro)
* Re-enable tax calculation e2e tests (#507) via Pol Miro (@polmiro)
* Skip running tax calculation tests based on date (#508) via Pol Miro (@polmiro)
* [WEB-2510] Pass brandingAppearance to Buttons (#461) via James O'Donnell (@james-od)
* Allow for Canary testing with ENV vars. (#512) via Nicola Sacco (@nicfix)
* Mock taxes endpoint when rate limited (v2) (#513) via Pol Miro (@polmiro)

## 1.4.3
### 🔄 Other Changes
* [PSP-189] Allow Paddle Api key on validation (#509) via Roger Solé (@rogersole)

## 1.4.2
## RevenueCat SDK
### 🐞 Bugfixes
* only load Stripe when calling .purchase() (#494) via Alfonso Embid-Desmet (@alfondotnet)

### 🔄 Other Changes
* Add tracking for tax calculations (#506) via Pol Miro (@polmiro)
* Fix concurrent call in `StrictMode` (#503) via Antonio Borrero Granell (@antoniobg)
* [WEB-2563] Improve robustness on integration tests (#502) via Pol Miro (@polmiro)
* Fix e2e test app user ID generation (#501) via Antonio Borrero Granell (@antoniobg)

## 1.4.1
## RevenueCat SDK
### 🐞 Bugfixes
* Fix tax calculation mistakenly launched (#499) via Pol Miro (@polmiro)

## 1.4.0
## RevenueCat SDK
### ✨ New Features
* [WEBF-4] Support subscriber attributes (#416) via Antonio Borrero Granell (@antoniobg)
### 🐞 Bugfixes
* Fix flickering button when taxes are being refreshed (#492) via Pol Miro (@polmiro)

## RevenueCatUI SDK
### 🐞 Bugfixes
* Design changes for Already Subscribed/Already Purchased (#478) via James O'Donnell (@james-od)

### 🔄 Other Changes
* Remove pending reason (#496) via Pol Miro (@polmiro)
* [WEB-2475] Better errors for Stripe setup on sandbox (#490) via Pol Miro (@polmiro)
* Fix flakey Email Deliverability test (#495) via James O'Donnell (@james-od)
* chore: add asserts for configure (#493) via Alfonso Embid-Desmet (@alfondotnet)

## 1.3.0
## RevenueCat SDK
### ✨ New Features
* feat: Tax support (private beta) (#489) via Víctor Ferrer García (@vicfergar)
* Increase top padding in mobile + Fix sandbox Close button (#477) via Alfonso Embid-Desmet (@alfondotnet)
* Support branded fonts in typography (#476) via Elena Pérez Rioja (@elenaperezrioja)
* Render wordmark when possible (#472) via Alfonso Embid-Desmet (@alfondotnet)
* Exposed the possibility of customizing the labels as internal parameter (#471) via Nicola Sacco (@nicfix)
* feat: Add support to Stripe Express checkout (#467) via Víctor Ferrer García (@vicfergar)
### 🐞 Bugfixes
* Fixed modal errors appearing below the form on mobile (#464) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* [WEB-2475] Refactors on error handling (#487) via Pol Miro (@polmiro)
* Adjust chromatic modes (#488) via Pol Miro (@polmiro)
* [WEB-2451] Simplify Tax Calculation Error Handling (#462) via Víctor Ferrer García (@vicfergar)
* Remove unused stripe styles (#486) via Pol Miro (@polmiro)
* Hide back button when coming from app (#475) via Pol Miro (@polmiro)
* Track rcSource (#474) via Pol Miro (@polmiro)
* Fix loading spinner positional glitch (#470) via Pol Miro (@polmiro)
* Remove unneeded payment-entry-processing enum value (#465) via Pol Miro (@polmiro)
* Bump fastlane from 2.227.1 to 2.227.2 (#468) via dependabot[bot] (@dependabot[bot])
* Bump nokogiri from 1.18.4 to 1.18.8 (#452) via dependabot[bot] (@dependabot[bot])
* Bump react-router and react-router-dom in /examples/webbilling-demo (#460) via dependabot[bot] (@dependabot[bot])

## 1.2.1
## RevenueCat SDK
### 📦 Dependency Updates
* [WEB-2480] Button to component lib (#453) via James O'Donnell (@james-od)

### 🔄 Other Changes
* Explicit align of header (#457) via Pol Miro (@polmiro)
* [WEB-2436] Update header and fix spacing (#451) via Pol Miro (@polmiro)
* A few minor text style fixes (#454) via Pol Miro (@polmiro)
* [WEB-2424] Trigger a tax calculation upon payment submission (#450) via Víctor Ferrer García (@vicfergar)
* refactor: Simplify Stripe integration and improve error handling (#444) via Víctor Ferrer García (@vicfergar)
* [WEB-2430] Update font sizes (#449) via Pol Miro (@polmiro)
* [WEB-2450] Add PayButton with Wallet (#446) via Pol Miro (@polmiro)
* Add stories for BrandingInfo (#448) via Pol Miro (@polmiro)

## 1.2.0
## RevenueCat SDK
### ✨ New Features
* Remove email step (#421) via Pol Miro (@polmiro)

### 🔄 Other Changes
* Add `isAnonymous` API (#445) via Toni Rico (@tonidero)
* Runes mode on a couple components (#442) via Pol Miro (@polmiro)
* Add an env var for non tax test api key (#443) via Pol Miro (@polmiro)
* Improvement integration testing (#441) via Pol Miro (@polmiro)
* Bump vite from 6.2.2 to 6.2.6 (#440) via dependabot[bot] (@dependabot[bot])
* Overhaul refactor integration tests (#437) via Pol Miro (@polmiro)
* WEB-2370 - part 1: Refactored the Stripe Payment Elements component to isolate the Payment Elements part (#432) via Nicola Sacco (@nicfix)
* chore: isolate tax calculation e2e tests (#439) via Víctor Ferrer García (@vicfergar)
* [WEB-2398] Do not present taxes to customers in `not_collecting` jurisdictions (FF) (#433) via Víctor Ferrer García (@vicfergar)
* Disable tax calculation E2E tests based on env var in CircleCI (#438) via Nicola Sacco (@nicfix)
* WEB-2370: Added E2E tests for the tax calculation behaviour (#436) via Nicola Sacco (@nicfix)

## 1.1.0
## RevenueCat SDK
### ✨ New Features
* Add pricePerWeek/pricePerMonth/pricePerYear APIs to PricingPhase (#428) via Toni Rico (@tonidero)
* Add new APIs to CustomerInfo to match our mobile SDKs (#426) via Toni Rico (@tonidero)
### 🐞 Bugfixes
* Fix PeriodUnit enum not being exported correctly (#429) via Toni Rico (@tonidero)

### 🔄 Other Changes
* Bump fastlane from 2.227.0 to 2.227.1 (#434) via dependabot[bot] (@dependabot[bot])
* Update esbuild, vite and vitest in example app to solve security vulnerabilities (#431) via Toni Rico (@tonidero)
* Bump esbuild and vitest (#430) via dependabot[bot] (@dependabot[bot])
* Bump esbuild and vite (#388) via dependabot[bot] (@dependabot[bot])
* [WEB-2367] Handle tax calculation errors (FF) (#425) via Víctor Ferrer García (@vicfergar)
* Adds ability to set PlatformInfo info used by hybrids integrating the JS SDK (#424) via Toni Rico (@tonidero)

## 1.0.6
## RevenueCat SDK
### 🐞 Bugfixes
* fix: strip out query parameters from pageUrl (#419) via Pol Miro (@polmiro)

### 🔄 Other Changes
* [WEB-2353] Improve PricingTable style (#418) via Pol Miro (@polmiro)
* Use rectangle for fantastic cat branding (#420) via Pol Miro (@polmiro)
* Bump nokogiri from 1.18.3 to 1.18.4 (#408) via dependabot[bot] (@dependabot[bot])
* fix: Handled submission errors not displayed when tax collection is enabled (FF) (#417) via Víctor Ferrer García (@vicfergar)
* [WEB-2013] Recalculate taxes during checkout (FF) (#413) via Víctor Ferrer García (@vicfergar)
* [WEB-2287] Represent tax breakdown within the pricing details (FF) (#411) via Víctor Ferrer García (@vicfergar)
* chore: Put tax calculations behind the `ALLOW_TAX_CALCULATION_FF` feature flag (#414) via Víctor Ferrer García (@vicfergar)
* Update story fixtures (#412) via Pol Miro (@polmiro)
* chore: Rename calculate tax endpoint (#410) via Víctor Ferrer García (@vicfergar)
* Rearrange state components into pages (#406) via Pol Miro (@polmiro)
* Extract needs payment info components (#402) via Pol Miro (@polmiro)
* [WEB-2013] Trigger initial tax calculation (FF) (#409) via Víctor Ferrer García (@vicfergar)
* Refactor `PurchasesUIInner` (#405) via Pol Miro (@polmiro)
* [WEB-2287] Add component ProductInfoWithTaxSupport (#401) via Pol Miro (@polmiro)
* Change fixture values for stories (#407) via Pol Miro (@polmiro)
* [WEB-2287] Add PricingTable (#400) via Pol Miro (@polmiro)
* [WEB-2287] Add PricingDropdown (#399) via Pol Miro (@polmiro)
* Extract StripePaymentElements (#404) via Pol Miro (@polmiro)
* Fix broken fixture (#403) via Pol Miro (@polmiro)
* Atomic design UI (#398) via Pol Miro (@polmiro)
* Organize stories per atomic design (#397) via Pol Miro (@polmiro)

## 1.0.5
## RevenueCat SDK
### 🐞 Bugfixes
* fix: non subscription double description (#395) via Pol Miro (@polmiro)
* Validate app user id on change (#368) via Pol Miro (@polmiro)
* fix: improve anonymous AppUserID generation compatibility for mobile browsers (#390) via Víctor Ferrer García (@vicfergar)

### 🔄 Other Changes
* Chromatic Diff Threshold (#392) via Pol Miro (@polmiro)
* Improve development setup (#393) via Nihal Gonsalves (@nihalgonsalves)
* Reorganize components (#389) via Pol Miro (@polmiro)
* Freeze storybook date (#391) via Pol Miro (@polmiro)
* Bump fastlane from 2.226.0 to 2.227.0 (#385) via dependabot[bot] (@dependabot[bot])
* Extract pricing components and stories (#380) via Pol Miro (@polmiro)
* Add support for pseudo-states on the storybook toolbar (#379) via Pol Miro (@polmiro)

## 1.0.4
## RevenueCat SDK
### 🐞 Bugfixes
* Fix tracking selected_payment_method (#386) via Pol Miro (@polmiro)

## 1.0.3
## RevenueCat SDK
### 🐞 Bugfixes
* Fix variables translation miss-matches (#383) via Pol Miro (@polmiro)
* Fix translations for `price_after_free_trial` (#381) via Pol Miro (@polmiro)

### 🔄 Other Changes
* Storybook with globals (#374) via Pol Miro (@polmiro)

## 1.0.2
## RevenueCat SDK
### 🐞 Bugfixes
* WEB-2336: Adjusted the gaps and moved the product description below the title (#377) via Nicola Sacco (@nicfix)
* fix: prevent RangeError in formatPrice across browsers (#376) via Víctor Ferrer García (@vicfergar)

## 1.0.1
## RevenueCat SDK
### 🐞 Bugfixes
* WEB-2327: Added a close and a back button when not in element (#372) via Nicola Sacco (@nicfix)
* Upgrade vitest to 2.1.9 (#370) via Antonio Pérez (@anperezrc)

## 1.0.0
## RevenueCat SDK
### 💥 Breaking Changes
* User interface redesign (#296) via Alfonso Embid-Desmet (@alfondotnet)

The new design introduces a new color scheme. Please test it to verify it aligns with your website's colors.
You can always customize them from our dashboard.

### 📦 Dependency Updates
* upgrade vitest to 2.1.9 (#365) via Alfonso Embid-Desmet (@alfondotnet)
* Bump nokogiri from 1.17.1 to 1.18.3 (#327) via dependabot[bot] (@dependabot[bot])

## 0.18.2
## RevenueCat SDK
### 🐞 Bugfixes
* Add `prepaid` entitlement period support (#343) via Toni Rico (@tonidero)

## 0.18.1
## RevenueCat SDK
### 🐞 Bugfixes
* Added prefix to unprefixed class (#334) via Nicola Sacco (@nicfix)

## 0.18.0
### 🔄 Other Changes
* User events (#302) via Pol Miro (@polmiro)

## 0.17.0
## RevenueCat SDK
### ✨ New Features
* WEB-1998: Allow metadata to be sent at purchase (#281) via Nicola Sacco (@nicfix)

## 0.16.0
## RevenueCat SDK
### 📦 Dependency Updates
* Bump fastlane from 2.225.0 to 2.226.0 (#261) via dependabot[bot] (@dependabot[bot])

### 🔄 Other Changes
* [WEB-2016] Rename Web Billing (#283) via Antonio Borrero Granell (@antoniobg)

## 0.15.2
## RevenueCatUI SDK
### 🐞 Bugfixes
* Fix broken e2e tests + upgrade purchases-ui-js version (#270) via Guido Torres (@guido732)

### 🔄 Other Changes
* Quieter test logs (#284) via Pol Miro (@polmiro)
* chore: upgrade storybook to latest (#276) via Alfonso Embid-Desmet (@alfondotnet)
* chore: add console.error in example app when API is not set (#275) via Alfonso Embid-Desmet (@alfondotnet)

## 0.15.1
## RevenueCat SDK
### 🐞 Bugfixes
* Fix for the select options background color on windows (#267) via Nicola Sacco (@nicfix)

## 0.15.0
## RevenueCat SDK
### ✨ New Features
* feat: Added Support for Direct Payment Flow (#260) via Víctor Ferrer García (@vicfergar)

### 🔄 Other Changes
* add onError callback that rejects the promise of the rendering (#263) via Guido Torres (@guido732)
* Update fastlane plugin to include some fixes and some other dependencies (#265) via Toni Rico (@tonidero)

## 0.14.0
## RevenueCat SDK
### ✨ New Features
* ECO-1704: SDK Localization (#241) via Nicola Sacco (@nicfix)
### 🐞 Bugfixes
* Update purchase-params.ts (#257) via Nicola Sacco (@nicfix)
* ECO-1813: PR to fix price conversions in different languages. (#256) via Nicola Sacco (@nicfix)
* fix: Improve payment method validation by displaying Stripe errors in the form when possible (#248) via Víctor Ferrer García (@vicfergar)
### 🔄 Other Changes
* chore: Publish storybook in Chromatic (#255) via Víctor Ferrer García (@vicfergar)
* adds e2e for variable replacement (#254) via Guido Torres (@guido732)
* adds test for puchase flow using rc_paywalls (#252) via Guido Torres (@guido732)
* [ECO-1783] Rename RCBillingAppConfig properties (#250) via Roger Solé (@rogersole)
* adds test for puchase flow using rc_paywalls via Guido Torres
* adds husky pre-commit hook to auto fix linting and formatting (#249) via Guido Torres (@guido732)

## 0.13.1
## RevenueCat SDK

### 📦 Dependency Updates
* Bump rexml from 3.3.8 to 3.3.9 (#225) via dependabot[bot] (@dependabot[bot])
* Migrated all dependencies into devDependencies since we build a UMD package (#239) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* [ECO-1743] Make payment method "selected" color match accent color (#243) via Víctor Ferrer García (@vicfergar)
* fix: disable the submit button until the payment details are set (#245) via Víctor Ferrer García (@vicfergar)
* [ECO-1701] Pass the variables from the SDK to the paywall (#240) via Guido Torres (@guido732)
* Change "plan" to "subscription" on success page copy (#234) via Ed Shelley (@MrEdwardo)

## 0.13.0
## RevenueCat SDK
### ✨ New Features
* ECO-1606: @internal @experimental renderPaywall method (#227) via Nicola Sacco (@nicfix)
* Add convenience method to generate RC-like anonymous IDs (#235) via Antonio Borrero Granell (@antoniobg)
### 🐞 Bugfixes
* Removing the lateral padding based on screen width only (#237) via Nicola Sacco (@nicfix)
* Remove logout button from the paywall page in the demo app (#236) via Nicola Sacco (@nicfix)

## 0.12.1
## RevenueCat SDK
### 📦 Dependency Updates
* ECO-1595: Bumping to svelte 5 for the upcoming purchases-ui-web (#226) via Nicola Sacco (@nicfix)
* Bump cookie and @bundled-es-modules/cookie (#231) via dependabot[bot] (@dependabot[bot])

## 0.12.0
## RevenueCat SDK
### ✨ New Features
* [ECO-1560] Add redemption info data on status response (#220) via Roger Solé (@rogersole)
### 🐞 Bugfixes
* Change purchase API to avoid breaking change (#229) via Toni Rico (@tonidero)
* Customization: Aligned luminance with the one in the Customer Portal and the WPL (#224) via Nicola Sacco (@nicfix)
* fix: Typo in the default accent color (#221) via Víctor Ferrer García (@vicfergar)

### 🔄 Other Changes
* fix: Adjust the default luminance threshold from 0.2 to 0.37 (#228) via Víctor Ferrer García (@vicfergar)

## 0.11.2
## RevenueCat SDK
### 🐞 Bugfixes
* Fix handling unrecognized error codes in purchase operation (#217) via Toni Rico (@tonidero)
### 📦 Dependency Updates
* Bump fastlane from 2.224.0 to 2.225.0 (#219) via dependabot[bot] (@dependabot[bot])
* Bump danger from 9.5.0 to 9.5.1 (#218) via dependabot[bot] (@dependabot[bot])

### 🔄 Other Changes
* Demo App: Allow using anonymous IDs and generate deep links on demo app (#213) via Toni Rico (@tonidero)

## 0.11.1
## RevenueCat SDK
### 🐞 Bugfixes
* Restored the default accent and focus colors used before the customization implementation (#215) via Nicola Sacco (@nicfix)

## 0.11.0
## RevenueCat SDK
### ✨ New Features
* Customisation: Toggle product description from the product info panel (#212) via Nicola Sacco (@nicfix)
* Customization: Added shapes, background colors and generated text color. (#209) via Nicola Sacco (@nicfix)
### 🐞 Bugfixes
* Fix locale to 'en' (#210) via Jens-Fabian Goetzmann (@jefago)
### 📦 Dependency Updates
* Fix security vulnerabilities (#211) via Toni Rico (@tonidero)
* ECO-1336: Revamping storybook to make it easier to implement UI changes in the sdk (#206) via Nicola Sacco (@nicfix)

### 🔄 Other Changes
* ECO-1336-layout components (#207) via Nicola Sacco (@nicfix)
* Adds RELEASING.md (#205) via JayShortway (@JayShortway)
* Adds fastlane/.env.SAMPLE (#204) via JayShortway (@JayShortway)

## 0.10.0
## RevenueCat SDK
### ✨ New Features
* Add support for getting a single offering (#201) via Antonio Borrero Granell (@antoniobg)
* Implement appearance configuration overrides (#171) via Guido Torres (@guido732)
### 🐞 Bugfixes
* Fix error message purchasing already purchased non-consumables (#200) via Toni Rico (@tonidero)
### 📦 Dependency Updates
* Bump fastlane from 2.223.1 to 2.224.0 (#199) via dependabot[bot] (@dependabot[bot])
## 0.9.0
## RevenueCat SDK
### ✨ New Features
* Support non renewable products. (#191) via Toni Rico (@tonidero)

### 🔄 Other Changes
* Change endpoint to use the new `/purchase` (#194) via Toni Rico (@tonidero)
* Update UI to support consumables and non consumables (#193) via Toni Rico (@tonidero)

## 0.8.0
## RevenueCat SDK
### ✨ New Features
* Add support for `placements` (#189) via Toni Rico (@tonidero)
### 📦 Dependency Updates
* Bump fastlane from 2.222.0 to 2.223.1 (#192) via dependabot[bot] (@dependabot[bot])
* Bumped `vite-plugin-dts` version to the latest one (#184) via Nicola Sacco (@nicfix)
* Bump danger from 9.4.3 to 9.5.0 (#188) via dependabot[bot] (@dependabot[bot])
* Bump vite from 5.4.2 to 5.4.6 (#185) via dependabot[bot] (@dependabot[bot])
* Bump body-parser and express (#179) via dependabot[bot] (@dependabot[bot])

### 🔄 Other Changes
* Update fastlane plugin (#195) via Toni Rico (@tonidero)
* Update vite in demo app (#190) via Toni Rico (@tonidero)
* Add additional error details and display (#186) via Toni Rico (@tonidero)
* Create dependabot.yml (#187) via Toni Rico (@tonidero)
* [AUTOMATIC] Release/0.7.0 (#175) via RevenueCat Git Bot (@RCGitBot)

## 0.7.0
### New Features
* Create a `preload` method in `Purchases` to prefetch branding information. (#169) via Toni Rico (@tonidero)
* Add `amountMicros` to `Price` interface (#170) via Toni Rico (@tonidero)
### Bugfixes
* Improve purchase flow error handling for unknown errors (#173) via Toni Rico (@tonidero)
### Dependency Updates
* Bump svelte from 4.2.12 to 4.2.19 (#168) via dependabot[bot] (@dependabot[bot])
### Other Changes
* ECO-1398: Added the possibility to pass a currency in the demo app query string params (#167) via Nicola Sacco (@nicfix)

## 0.6.0
### New Features
* [Beta] Support different currencies (#161) via Toni Rico (@tonidero)
* Make main CTA not say "Pay" if the customer is starting a trial (#164) via Jens-Fabian Goetzmann (@jefago)
### Dependency Updates
* Bump rexml from 3.3.3 to 3.3.6 (#163) via dependabot[bot] (@dependabot[bot])
### Other Changes
* Improve formatted price calculation (#160) via Toni Rico (@tonidero)
* Eco 1249 rcbilling hostedcheckout add test harness for routes (#159) via Guido Torres (@guido732)

## 0.5.0
### New Features
* Add `presentedOfferingContext` type to include all context information (#152) via Toni Rico (@tonidero)
### Dependency Updates
* Bump rexml from 3.2.8 to 3.3.3 (#156) via dependabot[bot] (@dependabot[bot])
### Other Changes
* Update api-extractor and only diff markdown file for api tests (#154) via Toni Rico (@tonidero)
* Change modal border radius to 16px (#151) via Jens-Fabian Goetzmann (@jefago)
* [Behavior change] Fail configuration if trying to add additional headers that are reserved for SDK (#150) via Toni Rico (@tonidero)

## 0.4.0
### New Features
* Add support for `proxyURL` to redirect requests (#148) via Toni Rico (@tonidero)
* Add support for adding additional headers on http requests (#147) via Toni Rico (@tonidero)
### Bugfixes
* [EXTERNAL] Fix storybook development mode (#145) contributed by @AbraaoAlves (#146) via Toni Rico (@tonidero)

## 0.3.4
### Dependency Updates
* Update storybook to fix security concern (#142) via Toni Rico (@tonidero)
### Other Changes
* Add backend email validation errors display to email screen (#143) via Toni Rico (@tonidero)

## 0.3.3
### Bugfixes
* Fix side info not showing when not specifying purchase option (#138) via Toni Rico (@tonidero)

## 0.3.2
### Dependency Updates
* Bump braces from 3.0.2 to 3.0.3 (#129) via dependabot[bot] (@dependabot[bot])
* Bump ws from 6.2.2 to 6.2.3 (#131) via dependabot[bot] (@dependabot[bot])
### Other Changes
* Validate email in SDK (#135) via Toni Rico (@tonidero)
* Show better errors in purchase flow when user is subscribed (#133) via Toni Rico (@tonidero)

## 0.3.1
### Dependency Updates
* Bump braces from 3.0.2 to 3.0.3 in /examples/rcbilling-demo (#127) via dependabot[bot] (@dependabot[bot])
* Bump ws and puppeteer in /examples/rcbilling-demo (#128) via dependabot[bot] (@dependabot[bot])
### Other Changes
* Make demo app independent of entitlement ID (#126) via Jens-Fabian Goetzmann (@jefago)
* Small demo app changes (#125) via Jens-Fabian Goetzmann (@jefago)
* Add new `OfferNotFound` error parsing to backend request error processing (#124) via Toni Rico (@tonidero)
* Add processed `period` to `PricingPhase` (#123) via Toni Rico (@tonidero)
* Update vite dependency in RCBilling demo app (#120) via Toni Rico (@tonidero)

## 0.3.0
### New Features
* Add `title` and `description` to Product (#121) via Toni Rico (@tonidero)
* Trial support (#117) via Nicola Sacco (@nicfix)
### Dependency Updates
* Bump rexml from 3.2.6 to 3.2.8 (#114) via dependabot[bot] (@dependabot[bot])
### Other Changes
* Added support for SubscriptionPurchaseOptions in ProductResponses (#113) via Nicola Sacco (@nicfix)
* Allow multiple configure calls to create new purchases (#112) via Toni Rico (@tonidero)
* Redesigned demo app (#111) via Jens-Fabian Goetzmann (@jefago)

## 0.2.2
### Dependency Updates
* Bump ejs from 3.1.9 to 3.1.10 (#109) via dependabot[bot] (@dependabot[bot])
### Other Changes
* Only update docs index on latest stable releases (#107) via Toni Rico (@tonidero)

## 0.2.1
### Dependency Updates
* Bump vite from 5.2.2 to 5.2.6 (#106) via dependabot[bot] (@dependabot[bot])
* Bump express from 4.19.1 to 4.19.2 (#105) via dependabot[bot] (@dependabot[bot])
### Other Changes
* Improve API key validation (#104) via Toni Rico (@tonidero)

## 0.2.0
### New Features
* [BIL-292] Add `formattedPrice` to Price (#102) via Toni Rico (@tonidero)

## 0.1.3
### Other Changes
* Improve package.json with some useful info to be populated in npmjs (#99) via Toni Rico (@tonidero)
* Update dependencies to latest versions (#100) via Toni Rico (@tonidero)
* Handle network errors (#98) via Toni Rico (@tonidero)

## 0.1.2
### Bugfixes
* Fix CustomerInfo parsing and add support to non subscription parsing (#95) via Toni Rico (@tonidero)

## 0.1.1
### Bugfixes
* Jfg fix responsive design (#93) via Jens-Fabian Goetzmann (@jefago)

## 0.1.0
### New Features
* Responsive UI for purchase flow (#85) via Jens-Fabian Goetzmann (@jefago)
### Bugfixes
* Removed the .npmrc now that the demo app builds from the relative path (#89) via Nicola Sacco (@nicfix)
* URL encode user defined parameters in urls (#82) via Toni Rico (@tonidero)
### Other Changes
* Responsive UI polish (#91) via Jens-Fabian Goetzmann (@jefago)
* Rename `.npmrc` to `.npmrc.SAMPLE` and only rename back for publishing CI job (#90) via Toni Rico (@tonidero)
* Replaced image with another one (#88) via Nicola Sacco (@nicfix)
* Stick with npm and update readmes (#87) via Jens-Fabian Goetzmann (@jefago)
* Send `presented_offering_identifier` in `POST /subscribe` (#84) via Toni Rico (@tonidero)
* Verify API key and user id are valid during configuration (#83) via Toni Rico (@tonidero)
* Fix version auto-bump automation (#81) via Toni Rico (@tonidero)
* Improve README in preparation of making SDK public (#80) via Toni Rico (@tonidero)
* Separate API keys for E2E tests and demo (#79) via Toni Rico (@tonidero)
* Deploy demo page CircleCI (#78) via Toni Rico (@tonidero)

## 0.0.18
### Bugfixes
* Fix deployment of library after moving to CircleCI (#76) via Toni Rico (@tonidero)

## 0.0.17
### New Features
* Add `Logger` class and `setLogLevel` method to control what logs are printed to console. (#72) via Toni Rico (@tonidero)
* Add close button in email input screen (#73) via Toni Rico (@tonidero)
### Bugfixes
* Support multiple period durations (#74) via Toni Rico (@tonidero)
### Other Changes
* Add Fastlane + CircleCI for automation and move docs out of SDK repo into dedicated repo. (#70) via Toni Rico (@tonidero)

# 0.0.16
- Rename getInstance to getSharedInstance and initializePurchases to configure (#69)

# 0.0.15
- Move the SDK to a singleton pattern with initializer method (#67)

# 0.0.14
- Rename package timed accessors to match other SDKs (#65)

# 0.0.13
- Add `availablePackages` to `Offering` type (#63)
- Add api-extractor and api-documenter (#61)
- Add docs for public API (#60)
- Small magic form improvements (#59)

# 0.0.12
- Update README with latest API changes (#47)
- Use Stripe params from the server instead of env variables (#57)
- Use getCustomerInfo internally in isEntitledTo API (#56)
- Handle errors in magic form (#55)
- Change to use /operation endpoint to poll for purchase status (#53)
- Type check tests in CI (#51)
- Consume branding info endpoint from Purchases.js (#52)
- Add svelte-check to check for errors in svelte files (#54)
- Add most missing `CustomerInfo` properties (#50)
- Add `presentedOfferingIdentifier` to Product type (#49)
- Improve offering types (#48)
- Add `X-Is-Sandbox` header to all requests (#45)
- Handle networking errors (#43)
- Add networking layer (#41)
- Improve `purchasePackage` API to return errors as exceptions (#40)

# 0.0.11
- Added support to sandbox api keys
- Removed the environment parameter

# 0.0.10

- Embedded UI (#24)
- Move rcbilling-demo to purchases-js (#32)
- Rename listOfferings to getOfferings, OfferingsPage to Offerings and remove getPackage (#34)
- Add puppeteer to execute E2E tests of purchasing flow (#33)
- Hide offerings with no found products (#31)

# 0.0.9

- Add `current` to offerings in #26
- Add log for missing product ids when getting offerings in #29
- Remove `pricePerPackageId` field from offerins in #27
- Make `all` field in offerings a dictionary in #28

# 0.0.3

- Add prettier by @francocorreasosa in #13
- Bug: fix some types by @alfondotnet in #14

# 0.0.2

- Fix publishing to NPM by @alfondotnet in # 10
- BIL-40: Add subscribe method by @francocorreasosa in #11
- Only build ES modules by @alfondotnet in #12

# 0.0.1

Initial release 🐱🚀

- Add Vite by @alfondotnet in #1
- add README by @alfondotnet in #2
- Fon/add entrypoint by @alfondotnet in #3
- Simplify existing methods + MSW by @alfondotnet in #5
- Added the listOfferings method by @nicfix in #4
- Migrated to the new price naming by @nicfix in #6
- BIL-15: isEntitledTo method! by @nicfix in #7
- Rename / Clean up package prior to publishing to NPM by @alfondotnet in #9
