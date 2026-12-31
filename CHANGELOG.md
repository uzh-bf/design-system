# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [5.0.0-alpha.8](https://github.com/uzh-bf/design-system/compare/v5.0.0-alpha.7...v5.0.0-alpha.8) (2026-12-31)


### Bug Fixes

* **datetime-picker:** keep time controls reachable in short viewports ([#247](https://github.com/uzh-bf/design-system/issues/247)) ([cdeb634](https://github.com/uzh-bf/design-system/commit/cdeb634dc617eab5ffabec81971e3395611a86d4))
* **deps:** align Radix, remediate v5 tooling and verify Recharts resizing ([#246](https://github.com/uzh-bf/design-system/issues/246)) ([e671168](https://github.com/uzh-bf/design-system/commit/e671168786718ed35a20cc6e23c7edb270219a90))
* **deps:** patch js-yaml and minimatch in v5 lint tooling ([#249](https://github.com/uzh-bf/design-system/issues/249)) ([92ae0bc](https://github.com/uzh-bf/design-system/commit/92ae0bcd10ee47d04f0d794ffc48988eef61c7ce))


### Other

* **release:** reconcile design system 5.0.0-alpha.7 ([#243](https://github.com/uzh-bf/design-system/issues/243)) ([e8208e3](https://github.com/uzh-bf/design-system/commit/e8208e375c02c70fe9b515e30ef595c5cf1631f2))


### Build and CI

* **deps:** migrate Syncpack and bundled declaration generation ([#248](https://github.com/uzh-bf/design-system/issues/248)) ([67cae69](https://github.com/uzh-bf/design-system/commit/67cae69b32e470cf4768a6dcde74d492fc706ba8))

## [5.0.0-alpha.7](https://github.com/uzh-bf/design-system/compare/v5.0.0-alpha.5...v5.0.0-alpha.7) (2026-10-28)


### ⚠ BREAKING CHANGES

* **resizable:** use native Panels 4 through both entries (#233)

### Bug Fixes

* **calendar:** align locale metadata and preserve picker contracts ([#228](https://github.com/uzh-bf/design-system/issues/228)) ([ce380d4](https://github.com/uzh-bf/design-system/commit/ce380d469259ca03d3c66380a8073a7cc8810e8c))
* **controls:** restore accessible input and keyboard behavior ([#210](https://github.com/uzh-bf/design-system/issues/210)) ([e5a734e](https://github.com/uzh-bf/design-system/commit/e5a734e48feb547cedfc3f54a6653ce9bc5192fc))
* **deps:** qualify native Next 16.4.1 fixtures ([#242](https://github.com/uzh-bf/design-system/issues/242)) ([3d4145f](https://github.com/uzh-bf/design-system/commit/3d4145f0690b3228fe7529cd46721617c2f11687))
* **pickers:** restore year navigation and error contrast ([#237](https://github.com/uzh-bf/design-system/issues/237)) ([a475e8c](https://github.com/uzh-bf/design-system/commit/a475e8cd86964ed0935c031fd8d2999b09a8d592))
* **sidebar:** preserve mobile props and opener focus ([#232](https://github.com/uzh-bf/design-system/issues/232)) ([274b7ae](https://github.com/uzh-bf/design-system/commit/274b7aedcc915340815b722249eb9d9069dac1e6))
* **theme:** preserve responsive component layouts and UZH visual contracts ([#214](https://github.com/uzh-bf/design-system/issues/214)) ([0f5e730](https://github.com/uzh-bf/design-system/commit/0f5e730476969c9c8d0de64b03ea38aa96813ee0)), closes [#365DD5](https://github.com/uzh-bf/design-system/issues/365DD5) [#5972C5](https://github.com/uzh-bf/design-system/issues/5972C5) [#1D4ED8](https://github.com/uzh-bf/design-system/issues/1D4ED8) [#6D28D9](https://github.com/uzh-bf/design-system/issues/6D28D9) [#111111](https://github.com/uzh-bf/design-system/issues/111111) [#BF0D3](https://github.com/uzh-bf/design-system/issues/BF0D3) [#BD3902](https://github.com/uzh-bf/design-system/issues/BD3902) [#bf0d3](https://github.com/uzh-bf/design-system/issues/bf0d3) [#c5224](https://github.com/uzh-bf/design-system/issues/c5224) [#bf0d3](https://github.com/uzh-bf/design-system/issues/bf0d3) [#111111](https://github.com/uzh-bf/design-system/issues/111111)


### Enhancements

* **chart:** support application-owned Recharts 3 and themed recipes ([#224](https://github.com/uzh-bf/design-system/issues/224)) ([a822118](https://github.com/uzh-bf/design-system/commit/a822118e1844cf567755f006e42335e476d4b9aa))
* **chat:** add themed presentation and native scrolling ([#234](https://github.com/uzh-bf/design-system/issues/234)) ([21d39d1](https://github.com/uzh-bf/design-system/commit/21d39d11795dd88585d07c8becb1cde8df935355))
* **code:** add CodeBlock, lazy highlighting and shadcn utilities ([#236](https://github.com/uzh-bf/design-system/issues/236)) ([30ed5c3](https://github.com/uzh-bf/design-system/commit/30ed5c3b0417da4f57b63ce657954cf8a2275361))
* **components:** align shared presentation and control APIs ([#225](https://github.com/uzh-bf/design-system/issues/225)) ([6e54cca](https://github.com/uzh-bf/design-system/commit/6e54ccaa133c5b9838cee88634472a7b7895a7f2)), closes [#365DD5](https://github.com/uzh-bf/design-system/issues/365DD5) [#5972C5](https://github.com/uzh-bf/design-system/issues/5972C5) [#1D4ED8](https://github.com/uzh-bf/design-system/issues/1D4ED8) [#6D28D9](https://github.com/uzh-bf/design-system/issues/6D28D9) [#111111](https://github.com/uzh-bf/design-system/issues/111111) [#BF0D3](https://github.com/uzh-bf/design-system/issues/BF0D3) [#BD3902](https://github.com/uzh-bf/design-system/issues/BD3902) [#bf0d3](https://github.com/uzh-bf/design-system/issues/bf0d3) [#c5224](https://github.com/uzh-bf/design-system/issues/c5224) [#bf0d3](https://github.com/uzh-bf/design-system/issues/bf0d3) [#111111](https://github.com/uzh-bf/design-system/issues/111111)
* **components:** extend Radix overlay and menu composition ([#226](https://github.com/uzh-bf/design-system/issues/226)) ([4edc5ac](https://github.com/uzh-bf/design-system/commit/4edc5acf049bdc469677c6bb08cb28d82940ed50))
* **components:** improve readable defaults and caller overrides ([#217](https://github.com/uzh-bf/design-system/issues/217)) ([866b1e3](https://github.com/uzh-bf/design-system/commit/866b1e3b82dd629792678eb089e875ff3937937b))
* **compositions:** verify public application journeys ([#239](https://github.com/uzh-bf/design-system/issues/239)) ([af1acfa](https://github.com/uzh-bf/design-system/commit/af1acfa0b22cc95ddb7a12e4445aa02cbe177226))
* **controls:** extend v5 primitive compatibility ([#223](https://github.com/uzh-bf/design-system/issues/223)) ([0cf9958](https://github.com/uzh-bf/design-system/commit/0cf9958025e48f84adf64123c149431a021f497d))
* **forms:** add native Questionnaire with ergonomic props ([#235](https://github.com/uzh-bf/design-system/issues/235)) ([ce3eabc](https://github.com/uzh-bf/design-system/commit/ce3eabcb013f7280079916a148517069882e4682))
* **forms:** complete RHF color date and time adapters ([#220](https://github.com/uzh-bf/design-system/issues/220)) ([a6d526a](https://github.com/uzh-bf/design-system/commit/a6d526ab40342fd0cee9dab76a322329a8771254))
* **forms:** extend RHF fields with textarea switch and PIN adapters ([#219](https://github.com/uzh-bf/design-system/issues/219)) ([7011647](https://github.com/uzh-bf/design-system/commit/70116476936bf52f8398446a052c2bdb7d1c9d86)), closes [#365DD5](https://github.com/uzh-bf/design-system/issues/365DD5) [#5972C5](https://github.com/uzh-bf/design-system/issues/5972C5) [#1D4ED8](https://github.com/uzh-bf/design-system/issues/1D4ED8) [#6D28D9](https://github.com/uzh-bf/design-system/issues/6D28D9) [#111111](https://github.com/uzh-bf/design-system/issues/111111) [#BF0D3](https://github.com/uzh-bf/design-system/issues/BF0D3) [#BD3902](https://github.com/uzh-bf/design-system/issues/BD3902) [#bf0d3](https://github.com/uzh-bf/design-system/issues/bf0d3) [#c5224](https://github.com/uzh-bf/design-system/issues/c5224) [#bf0d3](https://github.com/uzh-bf/design-system/issues/bf0d3) [#111111](https://github.com/uzh-bf/design-system/issues/111111)
* **forms:** unify field help and validation ([#213](https://github.com/uzh-bf/design-system/issues/213)) ([904f0c3](https://github.com/uzh-bf/design-system/commit/904f0c37a605b1d25f6a25f93a7c57d887b70bca))
* **resizable:** align primitives with native Panels 4 ([#229](https://github.com/uzh-bf/design-system/issues/229)) ([4569ac9](https://github.com/uzh-bf/design-system/commit/4569ac9e1e69c63738e37b4c6870d6f81473f0ca)), closes [#365DD5](https://github.com/uzh-bf/design-system/issues/365DD5) [#5972C5](https://github.com/uzh-bf/design-system/issues/5972C5) [#1D4ED8](https://github.com/uzh-bf/design-system/issues/1D4ED8) [#6D28D9](https://github.com/uzh-bf/design-system/issues/6D28D9) [#111111](https://github.com/uzh-bf/design-system/issues/111111) [#BF0D3](https://github.com/uzh-bf/design-system/issues/BF0D3) [#BD3902](https://github.com/uzh-bf/design-system/issues/BD3902) [#bf0d3](https://github.com/uzh-bf/design-system/issues/bf0d3) [#c5224](https://github.com/uzh-bf/design-system/issues/c5224) [#bf0d3](https://github.com/uzh-bf/design-system/issues/bf0d3) [#111111](https://github.com/uzh-bf/design-system/issues/111111)
* **resizable:** use native Panels 4 through both entries ([#233](https://github.com/uzh-bf/design-system/issues/233)) ([980b507](https://github.com/uzh-bf/design-system/commit/980b507f9bbae2668c35053b67376240f4793eb0))
* **theme:** align palette utilities and interaction tokens ([#216](https://github.com/uzh-bf/design-system/issues/216)) ([caf5656](https://github.com/uzh-bf/design-system/commit/caf565686fb066853c7e5fa3ddd39272b294dc24))
* **toast:** align Sonner options and theme behavior ([#230](https://github.com/uzh-bf/design-system/issues/230)) ([6c0575d](https://github.com/uzh-bf/design-system/commit/6c0575d63b1c30416f2c4d31c2139db680f08831))


### Build and CI

* **deps:** modernize v5 dependencies and compatibility checks ([#211](https://github.com/uzh-bf/design-system/issues/211)) ([c7de321](https://github.com/uzh-bf/design-system/commit/c7de321e41bdbc12c454de901d1cfa73d74f2a4b))
* **deps:** prune unused schema and browser timing paths ([#240](https://github.com/uzh-bf/design-system/issues/240)) ([b3dab6e](https://github.com/uzh-bf/design-system/commit/b3dab6eeb4163f26a04192b492e2e08891563e00))
* **deps:** remediate compatible v5 dependency advisories ([#218](https://github.com/uzh-bf/design-system/issues/218)) ([4d23c29](https://github.com/uzh-bf/design-system/commit/4d23c2993aaef87a065a2b68631deb154e3a6db1))
* **tooling:** adopt pnpm 12 with exact Panels exception ([#241](https://github.com/uzh-bf/design-system/issues/241)) ([83e683b](https://github.com/uzh-bf/design-system/commit/83e683b5f48673562d1d1a034abb0c764f9fdcc5))


### Documentation

* **project:** add v5 alpha release plan ([50ab98c](https://github.com/uzh-bf/design-system/commit/50ab98c2b85b72ac2b3fb2434fecd03f8fd8ee67))
* **v5:** record Radix coverage and migration plans ([#222](https://github.com/uzh-bf/design-system/issues/222)) ([f745b68](https://github.com/uzh-bf/design-system/commit/f745b68e98d2d62b95ad86852d031e9e03a599e9))


### Other

* **release:** prepare design system 5.0.0-alpha.6 ([2db4980](https://github.com/uzh-bf/design-system/commit/2db49802f886a55c2ac6ab02e930d426bad8ab36))
* **theme:** cover packed palette and reference compositions ([#215](https://github.com/uzh-bf/design-system/issues/215)) ([e90a7e6](https://github.com/uzh-bf/design-system/commit/e90a7e69a1b0f1756949e7cf06255a115c9093fb))

## [5.0.0-alpha.5](https://github.com/uzh-bf/design-system/compare/v5.0.0-alpha.4...v5.0.0-alpha.5) (2026-08-18)

All entries below land through [#207](https://github.com/uzh-bf/design-system/pull/207) ([736028a](https://github.com/uzh-bf/design-system/commit/736028a61784f69fb9f61d9094e604b66569a0e2)), which remediates the findings of the v5 GA package review.

### ⚠ BREAKING CHANGES

* **theme:** `ThemeProvider` no longer renders a themed container. It writes `data-theme` to `document.documentElement` from an effect and keeps it in sync, so a consumer ramp override on `:root[data-theme='uzh']` is no longer shadowed inside the provider's subtree, and portaled overlays resolve the same theme. Consequences: server-rendered markup should carry `<html data-theme="…">` for the theme the app starts in, because the attribute is written on the client; several mounted providers no longer create nested theme regions (the root keeps the theme written last); and the `dark` class belongs on the document root next to `data-theme` rather than on the provider's `className`. Apps that opted in through the provider alone also change visually: `--font-sans` resolves on the document root, so the theme typography reaches them for the first time and UZH text renders in Source Sans 3 instead of the system font stack.
* **tabs:** caller-supplied ids no longer become DOM ids. `tabs[].id` is now only a React list key, and `TabContent` no longer accepts an `id` prop; the trigger and panel ids are always derived from the tabs id and the tab value, so `aria-controls` and `aria-labelledby` resolve on both ends. Consumers that selected a trigger or panel through such an id (`#overview`) must switch to the `data-test`/`data-cy` attributes or a role-based selector.

### Bug Fixes

* **collapsible:** the English `Expand section`/`Collapse section` label no longer overrides a custom trigger's own accessible name, and the new optional `ariaLabel` prop makes the trigger name translatable.
* **forms:** RHF number fields announce their visible label (including the required marker) instead of the generic `Number` fallback; the fallback still names a standalone `NumberField` with no label at all.
* **label:** the required asterisk renders inside the labelling element in the tooltip variants too, so accessible names computed from the label (`aria-labelledby`, `<label for>`) include the visible required marker regardless of whether a tooltip is configured.
* **tabs:** generated ids strip every character outside `[a-zA-Z0-9_-]`, so the React 19 `useId()` delimiters no longer leak into ids that a CSS selector cannot address.

### Enhancements

* **scroll-area:** `tabIndex` reaches the scrollable viewport, so consumers can opt out of the tab stop; the default stays `0`.

### Build System / CI

* **ci:** the sharded a11y sweep's inventory protocol is asserted in CI over the downloaded shard artifacts, so a shrunken scan fails instead of passing silently; the visual regression job is blocking and both gates sit on the publish path. Fixes two defects in the visual-regression script that made it exit non-zero after a passing comparison on GitHub runners.

## [5.0.0-alpha.4](https://github.com/uzh-bf/design-system/compare/v5.0.0-alpha.3...v5.0.0-alpha.4) (2026-08-17)


### Features

* **a11y:** remediate accessible names, labels, and progressbar oracle (W4.1) ([#203](https://github.com/uzh-bf/design-system/issues/203)) ([7918c94](https://github.com/uzh-bf/design-system/commit/7918c947832792e695f4547d109f0db36d9d57d4))
* **a11y:** remediate ARIA structure, ownership, nested interactivity, and focusable scrolling (W4.2) ([#204](https://github.com/uzh-bf/design-system/issues/204)) ([60404c8](https://github.com/uzh-bf/design-system/commit/60404c84c6c50abab36be8bc1145c51264781f0a))
* **a11y:** remediate color contrast and zero exact inventory (W4.3) ([#205](https://github.com/uzh-bf/design-system/issues/205)) ([bb8cd4e](https://github.com/uzh-bf/design-system/commit/bb8cd4ed662a2b1226cd2caf09406a24e4a55645))
* **rsc:** isolate RHF behind dedicated client entry ([#197](https://github.com/uzh-bf/design-system/issues/197)) ([3bb6ade](https://github.com/uzh-bf/design-system/commit/3bb6ade0e9b95061d4bbf79fc385253576ae7ad7))


### Build and CI

* **release:** publish v5 tags through npm trusted publisher ([#195](https://github.com/uzh-bf/design-system/issues/195)) ([70eb98a](https://github.com/uzh-bf/design-system/commit/70eb98a9a25590b2f8215f41223c1233d7b23777))
* **size:** enforce v5 package budgets ([#196](https://github.com/uzh-bf/design-system/issues/196)) ([a4e982d](https://github.com/uzh-bf/design-system/commit/a4e982d9c3361b337db4a86c89484828686f4472))


### Enhancements

* **theme:** support complete primary ramp overrides ([d1825b4](https://github.com/uzh-bf/design-system/commit/d1825b450dc0b6899dece815811ab29bfc7524f1))


### Other

* **a11y:** pin exact serious-critical inventory ([#201](https://github.com/uzh-bf/design-system/issues/201)) ([e40f4f5](https://github.com/uzh-bf/design-system/commit/e40f4f5d06ea4f54c7b059dcc1eb13915fe9d9d9))
* **ds:** add deterministic visual regression protection ([#202](https://github.com/uzh-bf/design-system/issues/202)) ([76fddcb](https://github.com/uzh-bf/design-system/commit/76fddcbc665773b36a01e78b45bb5a5cecd4aad1))

## [5.0.0-alpha.3](https://github.com/uzh-bf/design-system/compare/v5.0.0-alpha.2...v5.0.0-alpha.3) (2026-08-09)


### Features

* **forms:** add RHF field wrappers ([0e1965e](https://github.com/uzh-bf/design-system/commit/0e1965e3042cbfc32db2efb17f9a59e1a0617c38))


### Bug Fixes

* **forms:** close RHF wrapper review gaps ([3a1bca8](https://github.com/uzh-bf/design-system/commit/3a1bca816b8e19f65f677df612cf97028e84b6ca))
* **forms:** close final RHF contract gaps ([29c1f67](https://github.com/uzh-bf/design-system/commit/29c1f67cb1591cbad793fd6f72aced23eb330ef7))
* **forms:** enforce exact RHF value contracts ([155fd49](https://github.com/uzh-bf/design-system/commit/155fd49b8473d6b93ffd98b94ba08608faa8308d))
* **forms:** expose message-less RHF invalid state ([41c866d](https://github.com/uzh-bf/design-system/commit/41c866df98299e78216bf42c608a4886390b9de4))
* **forms:** synchronize RHF programmatic number updates ([420791b](https://github.com/uzh-bf/design-system/commit/420791b9ac80f9c9a7b1a36d527564e3f54f02ce))
* **forms:** document explicit RHF control typing ([0867408](https://github.com/uzh-bf/design-system/commit/08674087c83adb2d2c0c78c1c1c0734c6dfc502e))
* **forms:** preserve native RHF field names and consumer semantics ([f5f6fc8](https://github.com/uzh-bf/design-system/commit/f5f6fc83ac4534c171c916cbf07b9b98077dc64c))
* **forms:** keep numeric RHF wrappers as textboxes and close button layout regression ([272254d](https://github.com/uzh-bf/design-system/commit/272254dffc021c3d0e626a82c22c80725d413199))


### Documentation

* **roadmap:** record v5 alpha publication ([f759b11](https://github.com/uzh-bf/design-system/commit/f759b1101b29646e6b5561e4b14cce891c69b5e8))
* **v5:** plan RHF W3 migration ([18df75e](https://github.com/uzh-bf/design-system/commit/18df75eb68176173f694090613b509aea8cbdcf8))

## [5.0.0-alpha.2](https://github.com/uzh-bf/design-system/compare/v4.1.6...v5.0.0-alpha.2) (2026-08-05)


### ⚠ BREAKING CHANGES

* **selectors:** collapse the selector contract onto a canonical layer
* **selectors:** ColorPicker dataHexInput.test now renders as data-test. It
previously rendered as the misspelled data-text, so a consumer asserting on
[data-text=...] against the hex input must update the selector.
* **selectors:** unify v5 test selector contract on table and workflow
* **theme:** finalize v5 D2-D5 conformance
* **a11y:** ariaLabel is now required on IconOnlyButtonProps and
IconOnlyDropdownProps; triggerAriaLabel is required on ColorPickerProps and
FormikColorPickerProps. TS-only, no runtime change for correctly typed callers.

Verification at c2d3fcb: tests/a11y 765/765, tests/smoke 454/454, tsc, eslint
and prettier clean, build clean with fonts 6/6. Axe is structurally blind to
most of these defects, so the evidence is 25 mutation-tested Playwright contract
assertions in tests/a11y/keyboard.spec.ts and tests/a11y/field-labeling.spec.ts.

Plan: project/2026-07-20-pr-182-v5-a11y-level-a-plan.md
* **deps:** require react-hook-form peer + correct v5 API docs
* **deps:** react-hook-form → optional peerDependency
* **exports:** remove ./ui and ./forms subpaths
* **exports:** remove Shadcn* prefix, raw shadcn moves to ./primitives
* **design-system:** existing consumers must import '@uzh-bf/design-system/css',
drop the '@source .../src' scan path that v5 no longer ships, and remove the
deleted --theme-font-primary / --source-sans-pro font vars. Add a peer-dependency
migration note and correct the theming section to state document-root theming is
the supported v5 mode (nested/portalled theming has known limits). Add package
description, repository and homepage for the npm page.

Refs TEST-1, TEST-2, CONS-6.
* **theme:** default theme is now 'neutral' (de-branded). UZH apps must set
data-theme="uzh". Removes undefined --theme-font-primary/--source-sans-pro font
injection points.

### Features

* **alert,badge:** add semantic status variants aligned to UZH spec ([a4476b9](https://github.com/uzh-bf/design-system/commit/a4476b974e26c62507fcf1dbf18477f8dfba7943))
* **avatar,table:** add avatar sizes + themed fallback, table hoverable opt-out ([041b3b6](https://github.com/uzh-bf/design-system/commit/041b3b648aa0a206bfc09e6d26c1181f671dc799))
* **ds:** add Combobox (searchable single-select) ([9d6b57f](https://github.com/uzh-bf/design-system/commit/9d6b57f48a3831fda22a2396a6981b78d4ed2f3c))
* **ds:** add DateRangePicker (range mode over Calendar) ([62382be](https://github.com/uzh-bf/design-system/commit/62382be55295a58c46c658915eea026642a88c7b))
* **ds:** add MultiSelect (multi-value combobox with chips) ([f81cc23](https://github.com/uzh-bf/design-system/commit/f81cc23dc72e7d42f5a64a434d276463003088f6))
* **ds:** add reference-backed advanced input variants ([deb8a7d](https://github.com/uzh-bf/design-system/commit/deb8a7d84596b10f2cd69046f58cdb4d45d1ad83))
* **ds:** surface + table structural match to reference (card/alert/table) ([5c3354e](https://github.com/uzh-bf/design-system/commit/5c3354e10a108a4b41b647e07b2f2a1ec3dddef2))
* **input,textarea:** add invalid prop mapped to aria-invalid ([ac44fc1](https://github.com/uzh-bf/design-system/commit/ac44fc1b8f3ba5ba2c52fd37e15d932ffe893e76))
* **refs:** complete v5 composite ref contracts ([77db882](https://github.com/uzh-bf/design-system/commit/77db88226e8c2fd14a59ca4e73ae869b5499a43d))
* **refs:** expose v5 direct-control refs ([#187](https://github.com/uzh-bf/design-system/issues/187)) ([b7d72b5](https://github.com/uzh-bf/design-system/commit/b7d72b5f309594ebfb02261c1fb35e85345a88bd))
* **selectors:** add root data prop to picker and calendar components ([7257ab3](https://github.com/uzh-bf/design-system/commit/7257ab395c1d5bf896a5c2155adeec06d3ade07e)), closes [#56](https://github.com/uzh-bf/design-system/issues/56)
* **selectors:** unify v5 test selector contract on table and workflow ([e86a3bc](https://github.com/uzh-bf/design-system/commit/e86a3bc1c14ac4b82ed897a8f49a1f872c11f568))
* **tabs,header:** underline tabs + h4 text-md token ([c794064](https://github.com/uzh-bf/design-system/commit/c794064ee2b8a2e09ca3cf5ffb75f18aa51d6b58))
* **theme:** add data-theme token layer with neutral default + uzh theme ([3aa7675](https://github.com/uzh-bf/design-system/commit/3aa76753c2a77c5b231798f98272fa9bf8c75b75))
* **theme:** add ThemeProvider, useTheme, migration docs ([9f7d92c](https://github.com/uzh-bf/design-system/commit/9f7d92ca388fe79053e10a24f319f2f8d491752c))
* **theme:** dark-mode status surfaces for alerts ([8caed2c](https://github.com/uzh-bf/design-system/commit/8caed2ce309cc590da7d300c2cf82046e768c684))
* **ui:** accordion design fidelity (bordered box, semibold triggers) ([6aeea40](https://github.com/uzh-bf/design-system/commit/6aeea40a6dcc16f0e6dae8118070fbd73d290d26))
* **ui:** add input-group, field primitives ([fb2f200](https://github.com/uzh-bf/design-system/commit/fb2f200be98d1fccd96dbb732e4405cd593057f2))
* **ui:** add item, button-group primitives ([7ff8264](https://github.com/uzh-bf/design-system/commit/7ff8264ec240b60e6581ae34554d224c4ddfa50b))
* **ui:** add spinner, kbd, empty primitives ([ef115e8](https://github.com/uzh-bf/design-system/commit/ef115e8d43d02a90094bc48837f7927bce5e8c89))
* **ui:** content/identity/time visual fidelity ([ee4bd95](https://github.com/uzh-bf/design-system/commit/ee4bd95b65e19f13c28d7fb4b1c41ef7ec7e9c3d))
* **ui:** overlay + feedback design fidelity ([ecba1af](https://github.com/uzh-bf/design-system/commit/ecba1afebaf49927772f98198e19369feca63119))


### Bug Fixes

* **a11y:** harden the sweep gate against false red and silent regressions ([a19ebe1](https://github.com/uzh-bf/design-system/commit/a19ebe1c2c00322cb92ec8c605abfe1c38db0363))
* **a11y:** WCAG Level A names, keyboard paths and states for core widgets ([#182](https://github.com/uzh-bf/design-system/issues/182)) ([55f48dc](https://github.com/uzh-bf/design-system/commit/55f48dc4aa971cd9027bb8cfc69471bb6744a3f5))
* **build:** externalize react-dom, react/jsx-runtime and all peers ([ef731aa](https://github.com/uzh-bf/design-system/commit/ef731aaafe2b462fba308426ab60418644533c1c))
* **ds:** align heading line-heights + card shadow tier to reference ([a0c63d0](https://github.com/uzh-bf/design-system/commit/a0c63d0265ea3b3c35b1cb39e511268e1c0451d6))
* **ds:** align navigation and menu polish to designer specs ([a8c7bc1](https://github.com/uzh-bf/design-system/commit/a8c7bc15d6fd3847e7ae152184f8f34b461dbfa8))
* **ds:** align overlay dialog and disclosure specs ([84b5b85](https://github.com/uzh-bf/design-system/commit/84b5b85cf4e5336c2674c4af779cee00f569f089))
* **ds:** align primitive components to designer specs ([9665640](https://github.com/uzh-bf/design-system/commit/9665640a0f78dcca88b4acfba09e77c7221b60f3))
* **ds:** align progress and carousel shapes to designer specs ([2213ad7](https://github.com/uzh-bf/design-system/commit/2213ad76375a443de8d39dd700f0efeafce59679))
* **ds:** avatar + badge structural match to reference ([53b988d](https://github.com/uzh-bf/design-system/commit/53b988dfb539df1098610de6e3e444cba65089ce))
* **ds:** button fixed-height size ladder (fluid opt-out) + trigger heights ([c4980e7](https://github.com/uzh-bf/design-system/commit/c4980e7caed36e60872616061e248ef5afbb902e))
* **ds:** chart story uses theme-reactive --theme-color-* tokens so bars follow the theme ([873419a](https://github.com/uzh-bf/design-system/commit/873419a3761d5546b5c3aa8c1c392cdde93c257d))
* **ds:** checkbox structural match to reference (18px, both impls) ([61ca4ce](https://github.com/uzh-bf/design-system/commit/61ca4ceea19848ea571761e17387907508669ea1))
* **ds:** pin-field cells + number-field height to reference ([baed41e](https://github.com/uzh-bf/design-system/commit/baed41e2271ca284a9654a0aec2429125731aa84))
* **ds:** skeleton/separator/progress structural match to reference ([bd602af](https://github.com/uzh-bf/design-system/commit/bd602af4e2f52b1cb64e1531dfb10a0914f9f907))
* **ds:** tabs underline strip to reference (drop full-width grid default) ([1e09789](https://github.com/uzh-bf/design-system/commit/1e09789cc6e8920c08ff96381aea2a1dd280dd1b))
* **ds:** tighten form density to reference (gaps + label/error sizes) ([3a91f68](https://github.com/uzh-bf/design-system/commit/3a91f6809106c3ab708b1d463bbd622cf594fd1f))
* **modal:** forward the primary button type so submit works ([36da2b6](https://github.com/uzh-bf/design-system/commit/36da2b600d95d6f93a28a21247dd05230616daf2))
* **selectors:** make the removal claims match the code ([e6f2d49](https://github.com/uzh-bf/design-system/commit/e6f2d499f2e89d101540a67b34bb9dac0c578816))
* **selectors:** tighten w1 selector proof after review ([77f7abf](https://github.com/uzh-bf/design-system/commit/77f7abfa12b4329b91d8aa9c1b0b2051e28c2489))
* **test:** scan the rendered story, not Ladle's chrome ([bad9e9d](https://github.com/uzh-bf/design-system/commit/bad9e9d688f4bc5e36cf5f2890aafa9b454aa88e)), closes [#182](https://github.com/uzh-bf/design-system/issues/182)
* **test:** wait for story attachment, not visibility ([d3f300e](https://github.com/uzh-bf/design-system/commit/d3f300ece8f3599eac4e7c241e469693bd6d7c5c))
* **theme:** finalize v5 D2-D5 conformance ([e565e9a](https://github.com/uzh-bf/design-system/commit/e565e9ade145612a785994b445e9f8d487fd1336))
* **theme:** repoint uzh chart palette to CD accent hues ([23b48a7](https://github.com/uzh-bf/design-system/commit/23b48a7b18099b90e4e048d839b9f3eaa7334106))
* **theme:** route hardcoded component colors through semantic tokens ([873eef6](https://github.com/uzh-bf/design-system/commit/873eef62a3e7710e78cd68bfe62f1db9801347b9))
* **ui:** align control height/radius/font to 40px/6px/14px spec ([f7ad8b7](https://github.com/uzh-bf/design-system/commit/f7ad8b79b08efbd68f53fd0f61d6d81723f25cbe))
* **ui:** checkbox unchecked border + pin-field individual boxes ([5e6aa06](https://github.com/uzh-bf/design-system/commit/5e6aa06e711741c66a548f40662d95b52dbf3877))
* **ui:** map destructive/secondary/status tokens to UZH brand hues ([beeab6f](https://github.com/uzh-bf/design-system/commit/beeab6fd3a2e5044df5e68229f6e7bc5d3bf2f58))
* **ui:** route active/selected/on states through UZH primary ([6a1b184](https://github.com/uzh-bf/design-system/commit/6a1b1848d3769403fa5d60574bd157ba8812755a))
* **ui:** route hardcoded wrapper colors through semantic tokens ([e348956](https://github.com/uzh-bf/design-system/commit/e34895633586d75a7e4caf7f1fc3ab2d33d16f24))
* **ui:** ship aspect-video in compiled CSS; cut v5.0.0-alpha.1 ([3b69340](https://github.com/uzh-bf/design-system/commit/3b69340bc6aa21caafe79e119ef5fd21b8f3ff15))
* **vercel:** deploy ladle branch builds as previews ([bb1ed4f](https://github.com/uzh-bf/design-system/commit/bb1ed4ff5ae1477c5e81c4d81108b9625968a3ac))


### Build and CI

* **a11y:** gate the build on a sharded axe sweep ([4e42ad0](https://github.com/uzh-bf/design-system/commit/4e42ad0223d30b453a3db42891893b1466fae4d8))
* **deps:** add sideEffects css carve-out for tree-shaking ([9358656](https://github.com/uzh-bf/design-system/commit/935865603de9dc80ca245c3d1aa064b0a180e9e6))
* **deps:** drop unused peers and duplicate animate plugin ([8afff37](https://github.com/uzh-bf/design-system/commit/8afff375b700da07e8d1844316487c83a31a81cd))
* **deps:** react-hook-form → optional peerDependency ([9db4fcc](https://github.com/uzh-bf/design-system/commit/9db4fccab18ee012f0b4e3ae81255cac3b5153ee))
* **deps:** require react-hook-form peer + correct v5 API docs ([167a7b1](https://github.com/uzh-bf/design-system/commit/167a7b198463fea609c7d211c4a64021c27f2ef9)), closes [#181](https://github.com/uzh-bf/design-system/issues/181)
* **ds:** run playwright a11y/smoke tests + upload report ([7600d07](https://github.com/uzh-bf/design-system/commit/7600d07f055382de69469ed9567c77aec68cee39))
* **ds:** run smoke in CI, drop a11y gate pending triage ([c3defae](https://github.com/uzh-bf/design-system/commit/c3defaee5a78ec82f008b9a224d4e7541a49b91f))
* **exports:** add ./primitives entrypoint for raw shadcn primitives ([175da43](https://github.com/uzh-bf/design-system/commit/175da4316f42f48416ac84de3308fa7645bb5588))
* **exports:** remove ./ui and ./forms subpaths ([47aa3a0](https://github.com/uzh-bf/design-system/commit/47aa3a0d0c3b060769cda5292f3b460afb9478b6))
* **release:** guard npm publish dist-tag and assert tag matches version ([dc0b063](https://github.com/uzh-bf/design-system/commit/dc0b063d15446200b662e0c3ef60745e226f80e3))
* **release:** reject prerelease ids that resolve to the reserved latest dist-tag ([e546fa2](https://github.com/uzh-bf/design-system/commit/e546fa2067eadcd741ac88a44b523c040e149d51))
* **release:** source the version from design-system only ([d3a9982](https://github.com/uzh-bf/design-system/commit/d3a998239e554e8402f35ad0ead963b1232149cc))
* **types:** stop tracking generated type declarations ([e7980c9](https://github.com/uzh-bf/design-system/commit/e7980c97e1a9f47df991d04ad02b97775030ec21))
* **types:** sync tracked index.d.ts with Formik [@deprecated](https://github.com/deprecated) jsdoc ([f456636](https://github.com/uzh-bf/design-system/commit/f456636e13a5f61b8442b571caabcfe0b1160d1a))


### Other

* **a11y:** baseline known Level-A debt as a blocking allowlist ([92075d7](https://github.com/uzh-bf/design-system/commit/92075d74206de87afe8343993683ac12f8ea069c))
* approve builds with pnpm ([0a78b2c](https://github.com/uzh-bf/design-system/commit/0a78b2c5095813d932243fe71e1cf60acc94dcb7))
* **docs:** prettier-format MIGRATION.md v5 tables ([c1e3e5e](https://github.com/uzh-bf/design-system/commit/c1e3e5efd1361b48cc8290175ef4674a45e0732c))
* **ds:** axe a11y sweep across all stories, both themes ([8ea860c](https://github.com/uzh-bf/design-system/commit/8ea860c3b223a5e0f9cf04fac7a5c3cf1da3c9ff))
* **ds:** fix prettier formatting + react-refresh lint warnings ([6ebc9b3](https://github.com/uzh-bf/design-system/commit/6ebc9b34b35a7b013d9ef0ff7509d98e9c81c06e))
* **ds:** playwright + axe tracer (button story) ([aede745](https://github.com/uzh-bf/design-system/commit/aede7452b5414287a71753c39fc83384ebaba7c2))
* **ds:** prettier-format self-hosted font sources ([b9291d0](https://github.com/uzh-bf/design-system/commit/b9291d055e6685997605372ab1564260e2bb0ba1))
* **ds:** prettier-format structural-alignment edits ([edb7952](https://github.com/uzh-bf/design-system/commit/edb79521ba06a88c270d3cfeb348a6d3062ac693))
* **ds:** regenerate designer-docs alignment declarations ([32feb2d](https://github.com/uzh-bf/design-system/commit/32feb2d43f4f37dcaacf9714066f8247381ab205))
* **ds:** regenerate type declarations for Button size prop ([6d6ba19](https://github.com/uzh-bf/design-system/commit/6d6ba19db1fda1bbc7ef0d676a5ea1990cfbc782))
* **ds:** regenerate type declarations for new composite components ([4b1ec73](https://github.com/uzh-bf/design-system/commit/4b1ec73b447b3dc217b3f3acb7c2bdecbf996570))
* **ds:** regenerate type declarations for v5 components ([646809e](https://github.com/uzh-bf/design-system/commit/646809ebbce9ac2bf7bc363f7618f348035b95f1))
* **ds:** smoke-render sweep across all stories ([900557a](https://github.com/uzh-bf/design-system/commit/900557a4c22267330bcfa357208ccf1326728f4f))
* gitignore UZH v5 design reference drop (zip + extract) ([ff45998](https://github.com/uzh-bf/design-system/commit/ff4599806a0da7e4f451b6723fa22d6970e7894f))
* ignore built tarballs + machine-local .claude, track launch.json ([27c5ee4](https://github.com/uzh-bf/design-system/commit/27c5ee47ea90a72a93f446089d6f80ce22f43cc5))
* ignore project/_local handoffs ([17e7372](https://github.com/uzh-bf/design-system/commit/17e7372a584da3b8c66b445330c030324797b0ec))
* **ladle:** drive global chrome theme from the theme switch (menu accent + active item) ([027566f](https://github.com/uzh-bf/design-system/commit/027566fc7c8f0e2657052efe1c98c522e3fc529b))
* **ladle:** persist theme/dark toggle across story navigation ([2e6aafc](https://github.com/uzh-bf/design-system/commit/2e6aafc81f27cf118e035b6a4d2d0f787f86af3d))
* **release:** prepare @uzh-bf/design-system v5.0.0-alpha.0 ([d4892ab](https://github.com/uzh-bf/design-system/commit/d4892ab49d7603e0cb92802137460540f2ff2da1))
* **repo:** ignore agent stack worktrees ([#185](https://github.com/uzh-bf/design-system/issues/185)) ([d99aeb0](https://github.com/uzh-bf/design-system/commit/d99aeb07ce2a4d27d1fbef0f73ac8d51b51f2cb1))
* **repo:** ignore local designer reference drop ([d2ca8d1](https://github.com/uzh-bf/design-system/commit/d2ca8d1f7c82ee1403d680a15de6116660d853da))
* **selectors:** make the calendar leak guard falsifiable ([39fc5ea](https://github.com/uzh-bf/design-system/commit/39fc5ea9469e70025b51d560a185f5f78c96acdd))
* **selectors:** pin root selector contract for pickers and calendar ([28431e2](https://github.com/uzh-bf/design-system/commit/28431e2462de390bec019497b493efab3bcb4c13))
* trim launch.json to portable ladle config ([829b954](https://github.com/uzh-bf/design-system/commit/829b95455e8cda12697db26d390a094400d21cc6))
* update design-system submodule with local changes ([2b5fb20](https://github.com/uzh-bf/design-system/commit/2b5fb208d0560b73860df7443837f59c91dba56d))
* update pnpm ([cb2cb92](https://github.com/uzh-bf/design-system/commit/cb2cb920b24a7dd8e7c3cac7017822d1eb954136))
* **vercel:** add ladle preview deployment config ([2135c49](https://github.com/uzh-bf/design-system/commit/2135c494ec004a8d444676774e7a701df05a0df4))


### Refactors

* **api:** tighten v5 public prop contracts ([#186](https://github.com/uzh-bf/design-system/issues/186)) ([66a3f64](https://github.com/uzh-bf/design-system/commit/66a3f64964937910d1c026a0b82185116245fa29))
* **button:** add the `asChild` prop to Button and pass it through to the underlying primitive ([925284a](https://github.com/uzh-bf/design-system/commit/925284a79160b579ddc1ba8d5321768bc8af0d06))
* **exports:** remove Shadcn* prefix, raw shadcn moves to ./primitives ([57a0776](https://github.com/uzh-bf/design-system/commit/57a0776bbe38f8173dff486427306dce9fd54dec))
* **forms:** mark Formik fields [@deprecated](https://github.com/deprecated) toward v6 removal ([78918cd](https://github.com/uzh-bf/design-system/commit/78918cdb7bf8af7ddb8594c4d45340b692f0deab))
* **selectors:** collapse the selector contract onto a canonical layer ([911de6b](https://github.com/uzh-bf/design-system/commit/911de6bfb5af31666e0327ad298efb2aeab73ed4))
* **theme:** route hardcoded uzh-* through semantic tokens ([ac68afb](https://github.com/uzh-bf/design-system/commit/ac68afb81a34452347ad0a192563295c390251f5))


### Enhancements

* **design-system:** split runtime bundle modules ([4627432](https://github.com/uzh-bf/design-system/commit/4627432709ab91aaf29c1c5129a9a79b5ab74246))
* **ds:** self-host Source Sans 3 and JetBrains Mono webfonts ([b6ce876](https://github.com/uzh-bf/design-system/commit/b6ce876aae861c51f4d8fc895c039702f38683c3))


### Documentation

* **adr:** record the two-door public API decision (0001) ([6550e9f](https://github.com/uzh-bf/design-system/commit/6550e9fba6e0ed3c60fc6a7e4f5c2dcd3223527d))
* **design-system:** document all v5 breaking changes and migration ([f2cec65](https://github.com/uzh-bf/design-system/commit/f2cec651a9658cf4d86cf355f07fbececdb4f0cf))
* **design-system:** rewrite npm README and ship expanded migration guide ([c26a32f](https://github.com/uzh-bf/design-system/commit/c26a32f9e7d987060cdc42e44e129ff510c24fc5))
* **ds:** correct Combobox search-keyword note ([3d4b164](https://github.com/uzh-bf/design-system/commit/3d4b16476160ff370a578c712c5b8e6ee3065fe9))
* **ds:** stories for ThemeProvider, Chart, Form, FormLabel (close doc gap) ([1f46b0b](https://github.com/uzh-bf/design-system/commit/1f46b0b038497b068bca333f03ef317fd1bed298))
* **project:** add a11y CI gate implementation plan ([e3f8a6b](https://github.com/uzh-bf/design-system/commit/e3f8a6b1d7a549de01839a4db85eea445aae2143))
* **project:** add designer-docs alignment plan ([450fccb](https://github.com/uzh-bf/design-system/commit/450fccba77d0e3d0c2f69460ec691b6697cb5281))
* **project:** add designer-docs PR screenshots ([a126a0d](https://github.com/uzh-bf/design-system/commit/a126a0da4fb196b997360a9920afbd61f2baab47))
* **project:** add structural-baseline alignment implementation plan ([d9b7221](https://github.com/uzh-bf/design-system/commit/d9b7221496c3715133439871c6cc65b08438b5c6))
* **project:** add v5 API consolidation plan ([819a81b](https://github.com/uzh-bf/design-system/commit/819a81b89b72a00318bf95c60cf3ca61d4105f90))
* **project:** add v5 design-conformance audit + remediation plan ([6ed2415](https://github.com/uzh-bf/design-system/commit/6ed241531aa229bf21ce1232bf8152be63fc1849))
* **project:** add v5 dual-theme (neutral/uzh) implementation plan ([26f86cd](https://github.com/uzh-bf/design-system/commit/26f86cd48cf2bb33caeeb23cc0cc7484880008d8))
* **project:** add v5 production-readiness roadmap plan ([029f48f](https://github.com/uzh-bf/design-system/commit/029f48f80075763b43e8458d5336e166f1a701ff))
* **project:** ADR keep-Ladle + a11y/playwright test plan ([6d56d64](https://github.com/uzh-bf/design-system/commit/6d56d649485d94bcc971aebd9581002cf8dbacb8))
* **project:** composite-components + doc-gap plan for v5 ([429b02a](https://github.com/uzh-bf/design-system/commit/429b02a3127da92259af29c3a6dce6442b9a0d25)), closes [#179](https://github.com/uzh-bf/design-system/issues/179)
* **project:** correct the Ladle story-prose finding ([098a46f](https://github.com/uzh-bf/design-system/commit/098a46f84031b32d1965b831fd2523b43259c07b))
* **project:** gate selector api collision ([f57d8ac](https://github.com/uzh-bf/design-system/commit/f57d8ac3accd62eca7f91fee7761b680258d0a2f))
* **project:** map post-a3 v5 roadmap ([c483d23](https://github.com/uzh-bf/design-system/commit/c483d237b8c1fe47520df63ba250b3bc639373c8))
* **project:** persist Fable review findings for PR [#181](https://github.com/uzh-bf/design-system/issues/181) ([4d08520](https://github.com/uzh-bf/design-system/commit/4d085204be9e86f409e5e60c45e6122a835d88d2))
* **project:** plan w2 selector rollout completion ([1d40e2a](https://github.com/uzh-bf/design-system/commit/1d40e2a620478bd1534708bee2200f96ff716953))
* **project:** record chart token fix + ladle-chrome revert ([c056256](https://github.com/uzh-bf/design-system/commit/c05625648b2133513c6d5d388b19fe2d26fac165))
* **project:** record D0 + D1 progress ([9059999](https://github.com/uzh-bf/design-system/commit/9059999488f3a017f42731bb183caa645145405a))
* **project:** record D1-D10 rulings from the 2026-07-23 decision grill ([83cfea3](https://github.com/uzh-bf/design-system/commit/83cfea3a4fd346f356e78b8c73926b904e990c9c))
* **project:** record D2 + D3, re-slice D3 (slider deferred, table->D4, tabs->D6) ([04b8b9d](https://github.com/uzh-bf/design-system/commit/04b8b9db8e026d483803c5b3a705f1dfa9a96924))
* **project:** record D4 + D5 progress ([262dd29](https://github.com/uzh-bf/design-system/commit/262dd2920a2f47c2566240bc7fa99bc9ba5ad2e5))
* **project:** record D6 + re-scope D7 to reference-backed only ([a2eece5](https://github.com/uzh-bf/design-system/commit/a2eece5a032c301e75f9e9e0454ea767ad69c7f9))
* **project:** record D7 + final-gate next ([eb57092](https://github.com/uzh-bf/design-system/commit/eb5709299c9e35305db67019bb9be8b53e9ce26d))
* **project:** record designer-docs visual verification ([b6305eb](https://github.com/uzh-bf/design-system/commit/b6305eb0fe0572612e3211910758c643b0a06404))
* **project:** record Fable findings F1-F4 resolved ([f65a122](https://github.com/uzh-bf/design-system/commit/f65a122ac941f342b5a5819ede29ee538ad605ab))
* **project:** record final gate (tests 1203 pass + secure) + Next Steps ([dec7489](https://github.com/uzh-bf/design-system/commit/dec7489d05cbf3d3a884c329c61c2085b47215d7))
* **project:** record final gate (tests+security green) + Next Steps ([1da9647](https://github.com/uzh-bf/design-system/commit/1da9647890b44f37ec3e26755baf6cfc448fedbd))
* **project:** record finish-gate results (thermo-nuclear + security PASS) ([9404f72](https://github.com/uzh-bf/design-system/commit/9404f72e0eefb86f898f90fa4cf2ba1a548ec872))
* **project:** record P0 slice completion (S1-S5) in roadmap progress ([21e05fa](https://github.com/uzh-bf/design-system/commit/21e05fa6291a6d8285f5e02784fc9e77a95d2001))
* **project:** record P1 decision-free batch (THEME-1/5/6/7) in roadmap progress ([971cce2](https://github.com/uzh-bf/design-system/commit/971cce20753eed9a17e8d719b3a0129366c20086))
* **project:** record R6/R7 progress + R8 footer review, consolidate deferred backlog ([e7fa7f0](https://github.com/uzh-bf/design-system/commit/e7fa7f06ce61373f05f3760f8dca059670462457))
* **project:** record review integration and [#182](https://github.com/uzh-bf/design-system/issues/182) correction status ([cdad51f](https://github.com/uzh-bf/design-system/commit/cdad51fe36c75fb89de00603f1809034dde65ddb))
* **project:** record S1/S2 review and fixes ([be7cf44](https://github.com/uzh-bf/design-system/commit/be7cf44d65b5ec12613a01d23ab841b8b9469cb8))
* **project:** record S3-S7 progress (Phase 1 code-complete) ([c7a40d2](https://github.com/uzh-bf/design-system/commit/c7a40d2ac947ae4e33c168e5385ec88769201fdf))
* **project:** record S8-S11 + security review progress ([70d5f59](https://github.com/uzh-bf/design-system/commit/70d5f594313b84100cccd63aed21afd6750ebb95))
* **project:** record T1 done + v5 lint/format pre-fix ([f4aaf88](https://github.com/uzh-bf/design-system/commit/f4aaf887b30349fc235bc0efd0a7d2e223bbf29a))
* **project:** record T2-T4 done + security review (SECURE_WITH_NOTES) ([6f552f9](https://github.com/uzh-bf/design-system/commit/6f552f9443202268e435863fb172782b2f5c8ed5))
* **project:** record the a11y harness defect and gate baseline ([855736c](https://github.com/uzh-bf/design-system/commit/855736c71e28ca013d9e85035eaf0a61cf67931b))
* **project:** record THEME-12 slice + draft PR [#180](https://github.com/uzh-bf/design-system/issues/180) in roadmap progress ([89e435c](https://github.com/uzh-bf/design-system/commit/89e435c6efa9f3b95e132ab857bc06ff81f51691))
* **project:** record types/ untrack slice + push authorization ([beaacf1](https://github.com/uzh-bf/design-system/commit/beaacf1f339889e0894f1c29e43379406041d1ae))
* **project:** record v5 API consolidation in roadmap ([684447a](https://github.com/uzh-bf/design-system/commit/684447ab9de9d49b94401e2bf0d5d818e1d5816e))
* **project:** refine selector contract fixture ([869eead](https://github.com/uzh-bf/design-system/commit/869eead99a3788737beca99a51574bbfeb9b3a1c))
* **project:** rename plan to pr-179, mark finish complete ([e880c91](https://github.com/uzh-bf/design-system/commit/e880c918282f36e68db1f4cb5bb3e58b0f8686c4))
* **project:** rename plan to pr-181 convention + record PR link ([a346882](https://github.com/uzh-bf/design-system/commit/a3468825ab921950f841d8e9d9e3d5d1b7695db4))
* **project:** sync roadmap with merged milestones [#181](https://github.com/uzh-bf/design-system/issues/181)-[#183](https://github.com/uzh-bf/design-system/issues/183) and the 2026-07-23 review ([324f3e1](https://github.com/uzh-bf/design-system/commit/324f3e16eb22c8e0af05397423a1f6730a65121a)), closes [#182](https://github.com/uzh-bf/design-system/issues/182) [#182](https://github.com/uzh-bf/design-system/issues/182)
* **project:** visual regression testing plan (docker-determinism-first) ([19cebb4](https://github.com/uzh-bf/design-system/commit/19cebb42e985fc97a66a320766901512244517b1))
* **roadmap:** define v5 prototype readiness ([7c4d6c1](https://github.com/uzh-bf/design-system/commit/7c4d6c1d54a0c4a5f92908f9b618761381cbaab5))
* **selectors:** align migration guide and roadmap with the shipped contract ([7411335](https://github.com/uzh-bf/design-system/commit/74113351b4cb6ceb89d59bbd156c96866360d893))
* **selectors:** correct stale selector examples in stories ([578fe1d](https://github.com/uzh-bf/design-system/commit/578fe1d464537a2c8536d94672a7d4fe1c723e1b))
* **selectors:** correct v5 selector claims in MIGRATION and story props ([337fd80](https://github.com/uzh-bf/design-system/commit/337fd808224d0d49c38743c5d8f1f0d97edf7580))
* **selectors:** drop the unasserted precedence claim from the type fixture ([035b923](https://github.com/uzh-bf/design-system/commit/035b9236a4558b3546aae71be67d8f268339d0bb))
* **selectors:** record stale data-testid story docs as w2 scope ([4555b5b](https://github.com/uzh-bf/design-system/commit/4555b5b7fdf0c987ca6ba0e82ab7fd3b547aeff8))
* **theme:** document Google Fonts CSP/privacy considerations ([00b2a6b](https://github.com/uzh-bf/design-system/commit/00b2a6b7f10e17b8dd4b83c91546203c916f2008))

### [4.1.6](https://github.com/uzh-bf/design-system/compare/v4.1.5...v4.1.6) (2025-10-26)


### Other

* clean up exports for hooks ([e767a1b](https://github.com/uzh-bf/design-system/commit/e767a1bec71a6629f9322eea8f2b2b0dff75a7cd))

### [4.1.5](https://github.com/uzh-bf/design-system/compare/v4.1.4...v4.1.5) (2025-10-26)


### Enhancements

* **Calendar:** enable dropdowns for month and year selection on calendar ([#178](https://github.com/uzh-bf/design-system/issues/178)) ([88d195a](https://github.com/uzh-bf/design-system/commit/88d195a07fd47886b93426da25208911fcf79bfa))


### Other

* add exports for development ([47380c3](https://github.com/uzh-bf/design-system/commit/47380c3749aa3040a5b5329db32bfd96b35d7603))
* update README ([5a2540f](https://github.com/uzh-bf/design-system/commit/5a2540fb61327d6e20e000ed93eaee05b931464b))
* update type definitions for datepicker components ([9a35e74](https://github.com/uzh-bf/design-system/commit/9a35e74d7faba00d2ddca3a944a064ce019bbce4))

### [4.1.4](https://github.com/uzh-bf/design-system/compare/v4.1.4-alpha.0...v4.1.4) (2025-09-23)


### Enhancements

* ***PinField:** remove all whitespaces when pasting values into standard and alphanumeric pin fields ([7eaabe1](https://github.com/uzh-bf/design-system/commit/7eaabe1390aa3a935569ab9348fcf50601326641))

### [4.1.4-alpha.0](https://github.com/uzh-bf/design-system/compare/v4.1.3...v4.1.4-alpha.0) (2025-09-19)


### Other

* add separate ui and forms entrypoints ([8ec4032](https://github.com/uzh-bf/design-system/commit/8ec40320dd552d2ae339d8e5faaf33a21b29142e))

### [4.1.3](https://github.com/uzh-bf/design-system/compare/v4.1.2...v4.1.3) (2025-09-11)


### Enhancements

* **UserNotification:** add possibility to make user notification dismissible ([11a5e9a](https://github.com/uzh-bf/design-system/commit/11a5e9a6f0029ac84209dfe6a240611b82c03134))

### [4.1.2](https://github.com/uzh-bf/design-system/compare/v4.1.1...v4.1.2) (2025-09-08)


### Enhancements

* **StepProgress:** add possibility to define custom styling for step propgress item ([23518e8](https://github.com/uzh-bf/design-system/commit/23518e8b969923d5808a3654c97521618646a496))

### [4.1.1](https://github.com/uzh-bf/design-system/compare/v4.1.0...v4.1.1) (2025-09-08)


### Enhancements

* **StepProgress:** add possibility to disable elements and broaden accepted value types for step items ([26aae13](https://github.com/uzh-bf/design-system/commit/26aae13f42a29216937656e8cd11101b90a39505))

## [4.1.0](https://github.com/uzh-bf/design-system/compare/v4.0.12...v4.1.0) (2025-09-04)


### Features

* **AlphaNumericPinField:** introduce new alphanumeric pin field component ([#177](https://github.com/uzh-bf/design-system/issues/177)) ([44c7e0c](https://github.com/uzh-bf/design-system/commit/44c7e0c56d66133c093013e128c044d3ebbe5a3e))

### [4.0.12](https://github.com/uzh-bf/design-system/compare/v4.0.11...v4.0.12) (2025-08-27)


### Bug Fixes

* **ui/select:** fix issue with large margin next to chevron icon on select component ([6f5f976](https://github.com/uzh-bf/design-system/commit/6f5f976d933614614eec4ada24c761f59356396d))

### [4.0.11](https://github.com/uzh-bf/design-system/compare/v4.0.10...v4.0.11) (2025-08-25)


### Enhancements

* **CycleCountdown:** add large size option for cycle countdown component ([a055a0b](https://github.com/uzh-bf/design-system/commit/a055a0bfc2f7994467013d87fec6e240783487b2))

### [4.0.10](https://github.com/uzh-bf/design-system/compare/v4.0.9...v4.0.10) (2025-08-24)


### Bug Fixes

* **Switch:** fix lock icon size on disabled switch after fontawesome upgrade ([8e6b6da](https://github.com/uzh-bf/design-system/commit/8e6b6da6c3fab5958f07914072147cc457b0dc05))

### [4.0.9](https://github.com/uzh-bf/design-system/compare/v4.0.8...v4.0.9) (2025-08-19)


### Bug Fixes

* **Checkbox:** make sure checkbox labels are centered with respect to checkbox ([2e0355a](https://github.com/uzh-bf/design-system/commit/2e0355a21c78a4e321a40534348ccdae8d8daacb))


### Other

* **Checkbox:** update styling of checkbox when disabled ([0e7cdf0](https://github.com/uzh-bf/design-system/commit/0e7cdf0d334a7a8638d0b6c8b224d664c89971f1))

### [4.0.8](https://github.com/uzh-bf/design-system/compare/v4.0.7...v4.0.8) (2025-08-09)


### Bug Fixes

* **UserNotification:** make sure that content styles are applied to entire content ([0f6f8f6](https://github.com/uzh-bf/design-system/commit/0f6f8f6a8982e5343370ccf2f7a70aef8b039d2a))

### [4.0.7](https://github.com/uzh-bf/design-system/compare/v4.0.6...v4.0.7) (2025-08-05)


### Bug Fixes

* **ui/pagination:** add possibility to define custom text for previous and next buttons on pagination ([faf3dcb](https://github.com/uzh-bf/design-system/commit/faf3dcbee7938c7060afb227c718348f05eff33a))

### [4.0.6](https://github.com/uzh-bf/design-system/compare/v4.0.5...v4.0.6) (2025-08-04)


### Enhancements

* **TextField:** add reset function for text inputs with cancellation icon ([dd220d9](https://github.com/uzh-bf/design-system/commit/dd220d9a159e9e6a79d849cd5b2dd678ee1daee3))

### [4.0.5](https://github.com/uzh-bf/design-system/compare/v4.0.4...v4.0.5) (2025-08-04)


### Enhancements

* **TextField:** add key listener on enter click for submission ([18ba16e](https://github.com/uzh-bf/design-system/commit/18ba16e190e3f7b3ece786f9c1165ac1a69ff732))

### [4.0.4](https://github.com/uzh-bf/design-system/compare/v4.0.3...v4.0.4) (2025-08-03)


### Bug Fixes

* **Dropdown:** update outdated key definition on dropdown items ([a0d97d5](https://github.com/uzh-bf/design-system/commit/a0d97d5bfc8e68c116e295ca3e34f8f176fa6caf))


### Enhancements

* **Tabs:** add possibility to define tooltips on tab triggers ([b86313b](https://github.com/uzh-bf/design-system/commit/b86313bfd71aed05a713b5dfd642579ec8ffe2b1))


### Other

* **Tabs:** update tooltips story for tabs to showcase full functionality ([30573c2](https://github.com/uzh-bf/design-system/commit/30573c2298bd08f3c95a16234b1d16e5e295af51))

### [4.0.3](https://github.com/uzh-bf/design-system/compare/v4.0.2...v4.0.3) (2025-07-31)


### Bug Fixes

* **Dropdown:** require id for dropdown items to set key attribute correctly ([6b83d13](https://github.com/uzh-bf/design-system/commit/6b83d13f7e8ed384147c5e1c98199c12d36593d3))

### [4.0.2](https://github.com/uzh-bf/design-system/compare/v4.0.1...v4.0.2) (2025-07-25)


### Bug Fixes

* **Tooltip:** change text style on tooltip from balanced to standard left-aligned ([dada918](https://github.com/uzh-bf/design-system/commit/dada918df2daf353514c57294b6f4edfec6fd454))


### Other

* **Dropdown:** add keys for all dropdown items to resolve corresponding warnings ([d07c921](https://github.com/uzh-bf/design-system/commit/d07c9216a01c39a2b61d3cf112d93541c081eb19))

### [4.0.1](https://github.com/uzh-bf/design-system/compare/v4.0.0...v4.0.1) (2025-07-18)


### Enhancements

* **Tabs:** add possibility to disable tab triggers ([42ded51](https://github.com/uzh-bf/design-system/commit/42ded51042f9bac4fa1b4440d6cd49e0f7855fef))

## [4.0.0](https://github.com/uzh-bf/design-system/compare/v4.0.0-alpha.9...v4.0.0) (2025-07-11)


### Enhancements

* **Modal:** handle loading states on modal more gracefully ([57a5bc2](https://github.com/uzh-bf/design-system/commit/57a5bc29f81d181a48c706d2ff258518deefc33d))


### Other

* remove release-please ([882919a](https://github.com/uzh-bf/design-system/commit/882919a6ebba7862a7c8b7c1140008a496aa00d2))
* update release workflow with access token ([43cac13](https://github.com/uzh-bf/design-system/commit/43cac1335346be686893ef8e25d64d3603996814))
* update release-please target branch ([d942e1a](https://github.com/uzh-bf/design-system/commit/d942e1a6940e97b556510db0d2a9486b39668bbf))

## [4.0.0-alpha.9](https://github.com/uzh-bf/design-system/compare/v4.0.0-alpha.8...v4.0.0-alpha.9) (2025-07-10)


### Bug Fixes

* **Select:** make sure that separators between select groups are automatically inserted correctly ([ec1a960](https://github.com/uzh-bf/design-system/commit/ec1a9603bbe82f1a79fdabcd698d15ca97397cf5))

## [4.0.0-alpha.8](https://github.com/uzh-bf/design-system/compare/v4.0.0-alpha.7...v4.0.0-alpha.8) (2025-07-04)


### Bug Fixes

* remove default padding of icons on buttons and other components ([694c148](https://github.com/uzh-bf/design-system/commit/694c148f7aed25090da54ac25fa3253bf1a0e058))

## [4.0.0-alpha.7](https://github.com/uzh-bf/design-system/compare/v4.0.0-alpha.6...v4.0.0-alpha.7) (2025-07-04)


### Bug Fixes

* ensure that svgs on triggers are not styled through parent components ([c443b95](https://github.com/uzh-bf/design-system/commit/c443b9540a638f89e1b2decf7a839061491735ec))

## [4.0.0-alpha.6](https://github.com/uzh-bf/design-system/compare/v4.0.0-alpha.5...v4.0.0-alpha.6) (2025-07-04)


### Bug Fixes

* ensure that preflight is correctly loaded for components in ladle ([134357d](https://github.com/uzh-bf/design-system/commit/134357db716b1a66dd7ab89918182ae2cc7f0c67))


### Dependencies

* minor updates to dependencies ([0369edb](https://github.com/uzh-bf/design-system/commit/0369edbf2921a7e21d1eccd078e84e0777b932c7))


### Refactors

* fully replace tailwind configuration with new CSS-based approach ([#170](https://github.com/uzh-bf/design-system/issues/170)) ([e04e2cb](https://github.com/uzh-bf/design-system/commit/e04e2cbfc32f71cb659ce805147643ec01163962))


### Other

* add AI generated readme and docstring content to all stories ([#169](https://github.com/uzh-bf/design-system/issues/169)) ([87410e6](https://github.com/uzh-bf/design-system/commit/87410e6a70f0499d6a35990740a9dd1ad94312bd))
* add context7 mcp meta information file ([1b85622](https://github.com/uzh-bf/design-system/commit/1b85622086f0b47f2803646e96ec1aea27796574))
* update styles to tailwind v4 standard styles and fix layout issues with new shadcn components ([362d9e4](https://github.com/uzh-bf/design-system/commit/362d9e44a021a2d80c310c490e188b802d123a83))

## [4.0.0-alpha.5](https://github.com/uzh-bf/design-system/compare/v4.0.0-alpha.4...v4.0.0-alpha.5) (2025-07-03)


### Refactors

* migrate ladle stories from tsx format to markdown ([#167](https://github.com/uzh-bf/design-system/issues/167)) ([0e750a8](https://github.com/uzh-bf/design-system/commit/0e750a88e6a88c2beefc67588f8b564841895861))


### Other

* ladle and tailwind configuration alongside overrided stylings ([f4714c8](https://github.com/uzh-bf/design-system/commit/f4714c860d9ffac321085ef4ce6af8be828dbd9c))
* remove preflight from tailwind design-system build ([efdef40](https://github.com/uzh-bf/design-system/commit/efdef409c60c095b3c53a5a71b89109aeb8c9329))
* remove shadow styles again from buttons and input components ([0ddb957](https://github.com/uzh-bf/design-system/commit/0ddb9575bcc4718092458366bad94dfa580f25e3))

## [4.0.0-alpha.4](https://github.com/uzh-bf/design-system/compare/v4.0.0-alpha.3...v4.0.0-alpha.4) (2025-06-23)


### Other

* remove outdated original shadcn components for react 18 ([59f87b4](https://github.com/uzh-bf/design-system/commit/59f87b443a53720125aaeb30eb77725cc60174b0))


### Enhancements

* add appropriate and consistent hover styles to all interactive components ([#166](https://github.com/uzh-bf/design-system/issues/166)) ([02c1ab0](https://github.com/uzh-bf/design-system/commit/02c1ab0a7c32650d306e1c689429803ff54901ee))
* exchange underlying shadcn components to react19-based versions ([#165](https://github.com/uzh-bf/design-system/issues/165)) ([f7fa262](https://github.com/uzh-bf/design-system/commit/f7fa2622a9fb42d72f990d1039c10b8b41c35c84))

## [4.0.0-alpha.3](https://github.com/uzh-bf/design-system/compare/v4.0.0-alpha.2...v4.0.0-alpha.3) (2025-06-23)


### Bug Fixes

* ***ui/dialog:** make sure dialogs open from center of screen ([998bd7e](https://github.com/uzh-bf/design-system/commit/998bd7e77057f80c0dfca31311adc21ad28a8edc))


### Enhancements

* upgrade design-system package to tailwind v4 ([#164](https://github.com/uzh-bf/design-system/issues/164)) ([3495217](https://github.com/uzh-bf/design-system/commit/349521726e65c8ed6be20fe4f0bd598624681227))

## [4.0.0-alpha.2](https://github.com/uzh-bf/design-system/compare/v4.0.0-alpha.1...v4.0.0-alpha.2) (2025-06-21)


### Bug Fixes

* **Progress:** change progress component to client-side rendering to ensure compatibility with used hooks ([13ca7db](https://github.com/uzh-bf/design-system/commit/13ca7dbe08c625258ae9523301f82d0e9c8e5e7e))


### Other

* remove size action to ensure passing actions for release-ready code ([bbfe213](https://github.com/uzh-bf/design-system/commit/bbfe21348952c12c6ed43bb9d7ec4e358aebb3f5))

## [4.0.0-alpha.1](https://github.com/uzh-bf/design-system/compare/v4.0.0-alpha.0...v4.0.0-alpha.1) (2025-06-21)


### Dependencies

* upgrade dependencies of design-system to latest version where possible ([#162](https://github.com/uzh-bf/design-system/issues/162)) ([53e085c](https://github.com/uzh-bf/design-system/commit/53e085c37bcb975631aa5d39b4c63d92a1d50535))


### Other

* add clean copy of shadcn components into originals folder for reference ([#163](https://github.com/uzh-bf/design-system/issues/163)) ([ea69ab4](https://github.com/uzh-bf/design-system/commit/ea69ab4afe8850cc168b208abe2c641b72bbde10))
* update all shadcn components to the newest version ([#161](https://github.com/uzh-bf/design-system/issues/161)) ([c0db420](https://github.com/uzh-bf/design-system/commit/c0db420206a143380f57a51646d8583c2aa74e5b))

## [4.0.0-alpha.0](https://github.com/uzh-bf/design-system/compare/v3.0.9...v4.0.0-alpha.0) (2025-06-20)


### Enhancements

* add use client to all components with client interaction ([#159](https://github.com/uzh-bf/design-system/issues/159)) ([d82f36d](https://github.com/uzh-bf/design-system/commit/d82f36d8975be03fe852dacdd7dc24e526dee9c3))

### [3.0.9](https://github.com/uzh-bf/design-system/compare/v3.0.8...v3.0.9) (2025-06-19)


### Bug Fixes

* **Dropdown:** update styling of dropdown trigger and resolve nested button issues ([1742bb7](https://github.com/uzh-bf/design-system/commit/1742bb7bf6c5cf5005388797d6a2c3cba4cb781b))

### [3.0.8](https://github.com/uzh-bf/design-system/compare/v3.0.7...v3.0.8) (2025-06-18)


### Bug Fixes

* **Textarea:** ensure that textarea fields do not show primary border on focus ([3504d37](https://github.com/uzh-bf/design-system/commit/3504d37e5641e26c37d9b8548a4f72cb3484c678))

### [3.0.7](https://github.com/uzh-bf/design-system/compare/v3.0.6...v3.0.7) (2025-06-17)


### Bug Fixes

* ***Field:** ensure that border of text / number fields does not change on focus ([68515ad](https://github.com/uzh-bf/design-system/commit/68515ad3626758a74130111e675b199f5914f908))
* **calendar:** ensure that selected styles override inactive other styles ([9a968f1](https://github.com/uzh-bf/design-system/commit/9a968f152a526d685725193daa093bfd6f90d45f))

### [3.0.6](https://github.com/uzh-bf/design-system/compare/v3.0.5...v3.0.6) (2025-06-12)


### Enhancements

* **Dropdown:** add possibility to define submenus on dropdowns ([ab16c86](https://github.com/uzh-bf/design-system/commit/ab16c86ac3078fffd25e1b7d2b44d8d9017c6aa6))

### [3.0.5](https://github.com/uzh-bf/design-system/compare/v3.0.4...v3.0.5) (2025-06-11)


### Bug Fixes

* **ColorPicker:** ensure that disabled color picker button does not take on selected color ([242cc2d](https://github.com/uzh-bf/design-system/commit/242cc2dc6d6242d69c93e9d5ed68ecd3aac1e448))
* **Tooltip:** ensure that trigger content is aligned left by default ([939dd96](https://github.com/uzh-bf/design-system/commit/939dd960c5d49c6b6646ca18099ed5913375567f))


### Enhancements

* add automatic deployment to github pages ([#158](https://github.com/uzh-bf/design-system/issues/158)) ([ecd9bf0](https://github.com/uzh-bf/design-system/commit/ecd9bf0c4cd6bcbaeafb2f420fc021322e7e2761))

### [3.0.4](https://github.com/uzh-bf/design-system/compare/v3.0.3...v3.0.4) (2025-06-04)


### Bug Fixes

* **ci:** revert changes back to tag-based action triggers ([0105bce](https://github.com/uzh-bf/design-system/commit/0105bce9d990a06b6ba89c97b1ab0c6adeb07fa6))

## [3.0.3](https://github.com/uzh-bf/design-system/compare/v3.0.2...v3.0.3) (2025-06-04)


### Bug Fixes

* **ci:** use release publishing as trigger for package publishing action ([e43c735](https://github.com/uzh-bf/design-system/commit/e43c735fb31b876e5d5df6bfaac93c1fe10b5f77))

## [3.0.2](https://github.com/uzh-bf/design-system/compare/v3.0.1...v3.0.2) (2025-06-04)


### Bug Fixes

* **ci:** explicitly specify branches and tag pushes that should trigger action builds ([1674815](https://github.com/uzh-bf/design-system/commit/16748153c6e384bc786a57237a0fd3c262fe459c))

## [3.0.1](https://github.com/uzh-bf/design-system/compare/v3.0.0...v3.0.1) (2025-06-04)


### Bug Fixes

* **ui/breadcrumb:** add missing shadcn breadcrumb story ([46e46ba](https://github.com/uzh-bf/design-system/commit/46e46bac2e361704389900b79be4779da99b8b6f))

## [3.0.0](https://github.com/uzh-bf/design-system/compare/v2.14.0...v3.0.0) (2025-06-04)


### Features

* add formik date picker and datetime picker components ([#146](https://github.com/uzh-bf/design-system/issues/146)) ([07aeced](https://github.com/uzh-bf/design-system/commit/07aeced199a2d8b91a6f0181d47ba42d74b2bb57))
* **Button:** replace button with shadcn version and updated styling ([#136](https://github.com/uzh-bf/design-system/issues/136)) ([689c0ef](https://github.com/uzh-bf/design-system/commit/689c0ef1e4d010ed95cad9923af6055e9f5e0012))
* **DatePicker:** add new shadcn-based date picker component ([#140](https://github.com/uzh-bf/design-system/issues/140)) ([f26954d](https://github.com/uzh-bf/design-system/commit/f26954db2b6b18e11e4c99925d971427c937e342))
* **Dropdown:** add new shadcn-based dropdown component ([#141](https://github.com/uzh-bf/design-system/issues/141)) ([33895b7](https://github.com/uzh-bf/design-system/commit/33895b7e8e4247c29b7e7e49ad362545e0ede699))
* **FormikDatetimePicker:** add new formik datetime picker component ([#147](https://github.com/uzh-bf/design-system/issues/147)) ([dab7419](https://github.com/uzh-bf/design-system/commit/dab74191eeac3b786e6f2c5aa9010a40f67947e4))
* introduce new formik pin field based on shadcn otp input component ([#148](https://github.com/uzh-bf/design-system/issues/148)) ([8982a8c](https://github.com/uzh-bf/design-system/commit/8982a8c82a80de199d7f15a68f6d87341db1b71d))
* introduce new select field based on shadcn implementation with custom interfaces ([#134](https://github.com/uzh-bf/design-system/issues/134)) ([808b052](https://github.com/uzh-bf/design-system/commit/808b052e1f0806c8aa9ca48416fb9e40f0ee22bd))
* **Modal:** implement new modal component based on shadcn dialog ([#142](https://github.com/uzh-bf/design-system/issues/142)) ([41a4f4c](https://github.com/uzh-bf/design-system/commit/41a4f4cf1fe7aa36159cadd633d37ea44947cd67))
* **Navigation:** replace navigation component through new and improved menubar-based implementation ([cfb3462](https://github.com/uzh-bf/design-system/commit/cfb3462bd96b3d8685785104231463029f84bd43))
* **Tabs:** add new shadcn-based tabs component ([#143](https://github.com/uzh-bf/design-system/issues/143)) ([c3bf4de](https://github.com/uzh-bf/design-system/commit/c3bf4dedc764430d52759bc31ab8e4c4b600fbfa))
* **Toast:** introduce new shadcn-based toast components ([#144](https://github.com/uzh-bf/design-system/issues/144)) ([d860d2b](https://github.com/uzh-bf/design-system/commit/d860d2b6a5deeb49784827177cd9b1b2ed78823e))
* **Tooltip:** add new shadcn-based tooltip component ([#145](https://github.com/uzh-bf/design-system/issues/145)) ([c598482](https://github.com/uzh-bf/design-system/commit/c5984822ff1056282af0a51aaf5c17c28d06b4e3))


### Bug Fixes

* add containerClassName on table ([438c0e2](https://github.com/uzh-bf/design-system/commit/438c0e2f7dedcb8d78cac7b687f481b0ae70d8cd))
* add menubar to shadcn component exports ([ef7ac49](https://github.com/uzh-bf/design-system/commit/ef7ac49d464246ade052ee850ca9605f916b57fa))
* **Button:** ensure that button size is identical for borderless variants ([d248ed7](https://github.com/uzh-bf/design-system/commit/d248ed7a6785f95a9411fc862a18053bcaad21d1))
* **Button:** override default background hover style on button when active ([5d82db4](https://github.com/uzh-bf/design-system/commit/5d82db45b59a5da31b0338374f66a1f67df5f4cc))
* **Button:** remove whitespace-nowrap default style from button component ([3e655ee](https://github.com/uzh-bf/design-system/commit/3e655ee9d77ecfb35082b1319cd5b80aed5eeedc))
* **Collapsible:** ensure that bottom margin is not set below chevron icon ([bd34379](https://github.com/uzh-bf/design-system/commit/bd343791b1b23951919b1f19cdf2d25ae2ae647a))
* **design-system:** add primary and secondary colors and shadcn colors to constants file ([2234686](https://github.com/uzh-bf/design-system/commit/2234686a8db958c32bc358ec69d9f6005f9360c8))
* do not include preflight in style.css, upgrade turbo and pin latest pnpm ([59fc18f](https://github.com/uzh-bf/design-system/commit/59fc18f32b5039adecd39becf7435f696b92788e))
* **forms/FormikDateChanger:** add missing export for date changer component ([2409764](https://github.com/uzh-bf/design-system/commit/24097647837ef7662ba07f56e8a902dcfb38a3f9))
* **forms/NewFormikSelectField:** ensure that cursor does not show pointer over disabled elements ([a7dd924](https://github.com/uzh-bf/design-system/commit/a7dd924258f411fb66c732ebc55e8cef4ad59331))
* **forms/SelectField:** make value optional and show placeholder if not set ([b96850f](https://github.com/uzh-bf/design-system/commit/b96850fe624b2c80a737e540023421a65f022b9c))
* **forms/TextareaField:** fix styling of input field ([15b6b30](https://github.com/uzh-bf/design-system/commit/15b6b30e67df73ce81e40a2b9768e07869154dc3))
* **Modal:** disable autofocus on open ([8f37aba](https://github.com/uzh-bf/design-system/commit/8f37abaf51ee77e3f019ac15451bf7ca4a0400ec))
* **Modal:** pass optional event handlers to all onClick functions ([f7e1449](https://github.com/uzh-bf/design-system/commit/f7e1449eee11b62d260be90863f2307c69e4cb48))
* **Modal:** resolve issues caused by nested portals and ensure that tooltips are shown despite content overflow ([#150](https://github.com/uzh-bf/design-system/issues/150)) ([89484f1](https://github.com/uzh-bf/design-system/commit/89484f118ad303b7434e4dcd5d1aa6aad950f425))
* **Navigation:** add missing notification badge on dropdown trigger ([2fb9d41](https://github.com/uzh-bf/design-system/commit/2fb9d411557698d36b610ff7edaa36ebf2fb174d))
* **packages/design-system:** field can be undefined in TextareaField ([70db230](https://github.com/uzh-bf/design-system/commit/70db2304f1bd3ba7c8975142a053988552a0f692))
* **Progress:** add missing className to background of progress component ([3b701bb](https://github.com/uzh-bf/design-system/commit/3b701bb00d8b7b1f1beaf8c94aeb2ffc50b30d96))
* remove radix styles from tailwind to resolve CI build issues ([#139](https://github.com/uzh-bf/design-system/issues/139)) ([594a4a3](https://github.com/uzh-bf/design-system/commit/594a4a3ddb79acbf9218930f195d5d2b73c4019c))
* remove select and dropdown item components from the corresponding parent elements ([c49fafe](https://github.com/uzh-bf/design-system/commit/c49fafec14919caad3c2ff0469f8526f9da3c91d))
* replace event handler types in dropdown and navigation components with more generic react event handlers ([a2e02bc](https://github.com/uzh-bf/design-system/commit/a2e02bcd425cde37ad7d9331638745fa36ac0260))
* resolve build errors by adding component type to shadcn menubar ([4658f5a](https://github.com/uzh-bf/design-system/commit/4658f5ac4a430705c0df4a1060d93ec829069152))
* resolve issues with validation of formik fields, fix escape disabled prop on new modal component, update date picker formatting ([93bbf8b](https://github.com/uzh-bf/design-system/commit/93bbf8b0e926f79a2aa0e039c2b74f0fdb0023d4))
* resolve typo in component name for formik number field ([9bba247](https://github.com/uzh-bf/design-system/commit/9bba247dace1ea97e3550069095f939db0771bac))
* **Select:** ensure that trigger text is always aligned to the left ([9b5b0a1](https://github.com/uzh-bf/design-system/commit/9b5b0a1272ad7468ae20ffc7086f0175b9a0743b))
* **Select:** make sure label is shown on trigger instead of value after selection ([f10abe2](https://github.com/uzh-bf/design-system/commit/f10abe22afad63f7c8717c4c9a24311882de227d))
* **Slider:** pass correct data attribute to slider thumb component ([2575c1b](https://github.com/uzh-bf/design-system/commit/2575c1b8214780d06dc317cf295a08e728392ff6))
* **Slider:** resolve issues with text alignment of slider labels ([fdf78df](https://github.com/uzh-bf/design-system/commit/fdf78df9ba2cccc0e9fb76aa167da477f8d625e3))
* **Switch:** add tooltip styling for switch component ([8779313](https://github.com/uzh-bf/design-system/commit/8779313b0d84f2cb8018757969ca2f7d5c82bd27))
* **Tabs:** keys should not be passed to components as attributes ([fa72fe1](https://github.com/uzh-bf/design-system/commit/fa72fe16a8865784010d464b184dc8b3e2118a49))
* **Toast:** add data attribute to dismissible button on toast ([89a2c74](https://github.com/uzh-bf/design-system/commit/89a2c741e0907f2337de0508dbfdb0be4eb318fe))
* **Toast:** ensure that title and description classnames are correctly accepted by typescript ([d754e38](https://github.com/uzh-bf/design-system/commit/d754e38183cf1736a272861361dc998d883ba384))
* undo changes related to formik field types ([2eb0a72](https://github.com/uzh-bf/design-system/commit/2eb0a7287399fc0ccdfd53cac6f0be14c3735c7f))
* update missing menubar type in shadcn ([014c1a4](https://github.com/uzh-bf/design-system/commit/014c1a47059093268482209b5aa51d3477ae33bc))
* **Workflow:** ensure that resolved steps are rendered correctly in the presence of tooltip symbol ([0a6c520](https://github.com/uzh-bf/design-system/commit/0a6c5205a1552a8afc666dc9975d1e4cca742ab6))


### Miscellaneous Chores

* release 3.0.0 ([821d778](https://github.com/uzh-bf/design-system/commit/821d778d5495cc691c3b75b916d5565de0f95fbf))

## [3.0.0-alpha.87](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.86...v3.0.0-alpha.87) (2025-06-02)


### Bug Fixes

* **Modal:** disable autofocus on open ([8f37aba](https://github.com/uzh-bf/design-system/commit/8f37abaf51ee77e3f019ac15451bf7ca4a0400ec))

## [3.0.0-alpha.86](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.85...v3.0.0-alpha.86) (2025-05-31)


### Other

* **Modal:** update styling of primary and secondary action buttons on modal ([f1af1ab](https://github.com/uzh-bf/design-system/commit/f1af1abe88f2d697f51ea9cc06d744065aa98210))

## [3.0.0-alpha.85](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.84...v3.0.0-alpha.85) (2025-05-30)


### Other

* ***DatePicker:** add testing attributes for calendar for date picker and datetime picker ([33c9d54](https://github.com/uzh-bf/design-system/commit/33c9d54de1d538747aa2504b3ab7b511b0575f43))

## [3.0.0-alpha.84](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.83...v3.0.0-alpha.84) (2025-05-30)


### Bug Fixes

* **Modal:** resolve issues caused by nested portals and ensure that tooltips are shown despite content overflow ([#150](https://github.com/uzh-bf/design-system/issues/150)) ([89484f1](https://github.com/uzh-bf/design-system/commit/89484f118ad303b7434e4dcd5d1aa6aad950f425))

## [3.0.0-alpha.83](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.82...v3.0.0-alpha.83) (2025-05-30)


### Enhancements

* **Tabs:** make sure tabs wrap around on small devices to flex-col layout ([d8cde06](https://github.com/uzh-bf/design-system/commit/d8cde06d2c9020d605935e892cf2db2228857592))

## [3.0.0-alpha.82](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.81...v3.0.0-alpha.82) (2025-05-29)


### Enhancements

* fix positioning issues for sonner-based toast and enhance styling options for new modal components ([99140f9](https://github.com/uzh-bf/design-system/commit/99140f9d9ed2d6f03c5f819779bfa58dbc305308))

## [3.0.0-alpha.81](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.80...v3.0.0-alpha.81) (2025-05-29)


### Enhancements

* extend modal action properties, make toast styling more flexible and fix dropdown trigger styling ([d48f84e](https://github.com/uzh-bf/design-system/commit/d48f84ee3fbbe7ff98efa5553e35fc48b58891e3))

## [3.0.0-alpha.80](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.79...v3.0.0-alpha.80) (2025-05-28)


### Features

* add formik date picker and datetime picker components ([#146](https://github.com/uzh-bf/design-system/issues/146)) ([07aeced](https://github.com/uzh-bf/design-system/commit/07aeced199a2d8b91a6f0181d47ba42d74b2bb57))
* **DatePicker:** add new shadcn-based date picker component ([#140](https://github.com/uzh-bf/design-system/issues/140)) ([f26954d](https://github.com/uzh-bf/design-system/commit/f26954db2b6b18e11e4c99925d971427c937e342))
* **Dropdown:** add new shadcn-based dropdown component ([#141](https://github.com/uzh-bf/design-system/issues/141)) ([33895b7](https://github.com/uzh-bf/design-system/commit/33895b7e8e4247c29b7e7e49ad362545e0ede699))
* **FormikDatetimePicker:** add new formik datetime picker component ([#147](https://github.com/uzh-bf/design-system/issues/147)) ([dab7419](https://github.com/uzh-bf/design-system/commit/dab74191eeac3b786e6f2c5aa9010a40f67947e4))
* introduce new formik pin field based on shadcn otp input component ([#148](https://github.com/uzh-bf/design-system/issues/148)) ([8982a8c](https://github.com/uzh-bf/design-system/commit/8982a8c82a80de199d7f15a68f6d87341db1b71d))
* **Modal:** implement new modal component based on shadcn dialog ([#142](https://github.com/uzh-bf/design-system/issues/142)) ([41a4f4c](https://github.com/uzh-bf/design-system/commit/41a4f4cf1fe7aa36159cadd633d37ea44947cd67))
* **Tabs:** add new shadcn-based tabs component ([#143](https://github.com/uzh-bf/design-system/issues/143)) ([c3bf4de](https://github.com/uzh-bf/design-system/commit/c3bf4dedc764430d52759bc31ab8e4c4b600fbfa))
* **Toast:** introduce new shadcn-based toast components ([#144](https://github.com/uzh-bf/design-system/issues/144)) ([d860d2b](https://github.com/uzh-bf/design-system/commit/d860d2b6a5deeb49784827177cd9b1b2ed78823e))
* **Tooltip:** add new shadcn-based tooltip component ([#145](https://github.com/uzh-bf/design-system/issues/145)) ([c598482](https://github.com/uzh-bf/design-system/commit/c5984822ff1056282af0a51aaf5c17c28d06b4e3))


### Bug Fixes

* resolve issues with validation of formik fields, fix escape disabled prop on new modal component, update date picker formatting ([93bbf8b](https://github.com/uzh-bf/design-system/commit/93bbf8b0e926f79a2aa0e039c2b74f0fdb0023d4))
* **Toast:** ensure that title and description classnames are correctly accepted by typescript ([d754e38](https://github.com/uzh-bf/design-system/commit/d754e38183cf1736a272861361dc998d883ba384))


### Enhancements

* change basis of text and number fields to be shadcn input component ([b5a1613](https://github.com/uzh-bf/design-system/commit/b5a1613e32573df64aee8eab93485d28b181ca22))
* **Textarea:** migrate textarea field to be based on shadcn textarea component ([7f87837](https://github.com/uzh-bf/design-system/commit/7f87837f3fd388f4917ce25bc14693723a576dc3))
* **Toast:** replace toast component with sonner-based version ([#149](https://github.com/uzh-bf/design-system/issues/149)) ([beb4f3b](https://github.com/uzh-bf/design-system/commit/beb4f3bcfeb89bac86501dd91f5eb94236bf75df))


### Refactors

* **Tabs:** make sure that export structure of tabs is consistent with other components ([3952c1e](https://github.com/uzh-bf/design-system/commit/3952c1ee60b4e040997e7885b973d22c4786f597))


### Other

* add wrappers for unused shadcn components ([c67bfb0](https://github.com/uzh-bf/design-system/commit/c67bfb0ceb468aa1f8f6f83a92c3fb6149277c43))
* re-export standard shadcn table components ([fae1950](https://github.com/uzh-bf/design-system/commit/fae1950117bfe6323fc07f027a465fffa2e148e9))

## [3.0.0-alpha.79](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.78...v3.0.0-alpha.79) (2025-05-16)


### Other

* add proper disabled states to text, textarea and number fields ([26a837f](https://github.com/uzh-bf/design-system/commit/26a837fc3635d05c30608ab93eee61cc8a52293f))

## [3.0.0-alpha.78](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.77...v3.0.0-alpha.78) (2025-05-07)


### Other

* **Toast:** update data testing attributes for toast component ([fba3fc5](https://github.com/uzh-bf/design-system/commit/fba3fc58ad6d81d87fd7862fadfa8dbba7bb8601))

## [3.0.0-alpha.77](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.76...v3.0.0-alpha.77) (2025-05-07)


### Other

* update types of modified components ([8f83289](https://github.com/uzh-bf/design-system/commit/8f83289d82262984d99708591cfd5b51e7d6c626))

## [3.0.0-alpha.76](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.75...v3.0.0-alpha.76) (2025-05-07)


### Bug Fixes

* **Toast:** add data attribute to dismissible button on toast ([89a2c74](https://github.com/uzh-bf/design-system/commit/89a2c741e0907f2337de0508dbfdb0be4eb318fe))

## [3.0.0-alpha.75](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.74...v3.0.0-alpha.75) (2025-04-24)


### Bug Fixes

* remove radix styles from tailwind to resolve CI build issues ([#139](https://github.com/uzh-bf/design-system/issues/139)) ([594a4a3](https://github.com/uzh-bf/design-system/commit/594a4a3ddb79acbf9218930f195d5d2b73c4019c))

## [3.0.0-alpha.74](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.73...v3.0.0-alpha.74) (2025-04-24)


### Other

* **Toast:** add data attributes to toast component for e2e testing ([3399fbb](https://github.com/uzh-bf/design-system/commit/3399fbba36d5730557375835af05a6e2f28b9b8f))

## [3.0.0-alpha.73](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.72...v3.0.0-alpha.73) (2025-03-24)


### Bug Fixes

* **Slider:** resolve issues with text alignment of slider labels ([fdf78df](https://github.com/uzh-bf/design-system/commit/fdf78df9ba2cccc0e9fb76aa167da477f8d625e3))


### Other

* type maintenance ([0f267ee](https://github.com/uzh-bf/design-system/commit/0f267ee170d535838d50d9c13fc41202f5fd8213))
* update auto-generated files ([46a2673](https://github.com/uzh-bf/design-system/commit/46a267351408838c8ec57826575cf012ab85ae3c))

## [3.0.0-alpha.72](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.71...v3.0.0-alpha.72) (2025-03-24)


### Other

* update generated types ([3602c78](https://github.com/uzh-bf/design-system/commit/3602c78dc51d449a26e2b55a327c4ac05c58610a))


### Enhancements

* **Slider:** update positioning of labels on slider and remove absolute styling where possible ([ca862b5](https://github.com/uzh-bf/design-system/commit/ca862b53a4bb15b489128848e2f3b53794415ea3))

## [3.0.0-alpha.71](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.70...v3.0.0-alpha.71) (2025-03-19)


### Other

* add default prevention and propagation stopping to onChange functions ([d3957f1](https://github.com/uzh-bf/design-system/commit/d3957f18a42725c34c0acb5119de7c6b49474ab7))
* fix wrong svg attribute in button loading icon ([15f4a0a](https://github.com/uzh-bf/design-system/commit/15f4a0add712cde29c8c6c17611c118fae3ef2f8))

## [3.0.0-alpha.70](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.69...v3.0.0-alpha.70) (2025-03-15)


### Bug Fixes

* **Button:** override default background hover style on button when active ([5d82db4](https://github.com/uzh-bf/design-system/commit/5d82db45b59a5da31b0338374f66a1f67df5f4cc))

## [3.0.0-alpha.69](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.68...v3.0.0-alpha.69) (2025-03-15)


### Other

* **Button:** remove active hover style on button ([f05fbf8](https://github.com/uzh-bf/design-system/commit/f05fbf8391fc8c11be0bbed501190e7736c0bf81))

## [3.0.0-alpha.68](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.67...v3.0.0-alpha.68) (2025-03-13)


### Enhancements

* **Button:** add optional loading attribute to button icon, hiding it when loading spinner is shown ([534a654](https://github.com/uzh-bf/design-system/commit/534a65407c1cb500f06e338520dffb59af18005d))

## [3.0.0-alpha.67](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.66...v3.0.0-alpha.67) (2025-03-12)


### Bug Fixes

* **Button:** remove whitespace-nowrap default style from button component ([3e655ee](https://github.com/uzh-bf/design-system/commit/3e655ee9d77ecfb35082b1319cd5b80aed5eeedc))

## [3.0.0-alpha.66](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.65...v3.0.0-alpha.66) (2025-03-04)


### Bug Fixes

* replace event handler types in dropdown and navigation components with more generic react event handlers ([a2e02bc](https://github.com/uzh-bf/design-system/commit/a2e02bcd425cde37ad7d9331638745fa36ac0260))

## [3.0.0-alpha.65](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.64...v3.0.0-alpha.65) (2025-03-03)


### Bug Fixes

* **Button:** ensure that button size is identical for borderless variants ([d248ed7](https://github.com/uzh-bf/design-system/commit/d248ed7a6785f95a9411fc862a18053bcaad21d1))


### Other

* updated types after component build ([c2d7e83](https://github.com/uzh-bf/design-system/commit/c2d7e838e71897d854d30573aabeaff98454b4c1))

## [3.0.0-alpha.64](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.63...v3.0.0-alpha.64) (2025-03-01)


### Bug Fixes

* remove select and dropdown item components from the corresponding parent elements ([c49fafe](https://github.com/uzh-bf/design-system/commit/c49fafec14919caad3c2ff0469f8526f9da3c91d))

## [3.0.0-alpha.63](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.62...v3.0.0-alpha.63) (2025-03-01)


### Bug Fixes

* undo changes related to formik field types ([2eb0a72](https://github.com/uzh-bf/design-system/commit/2eb0a7287399fc0ccdfd53cac6f0be14c3735c7f))

## [3.0.0-alpha.62](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.61...v3.0.0-alpha.62) (2025-02-28)


### Features

* **Button:** replace button with shadcn version and updated styling ([#136](https://github.com/uzh-bf/design-system/issues/136)) ([689c0ef](https://github.com/uzh-bf/design-system/commit/689c0ef1e4d010ed95cad9923af6055e9f5e0012))


### Other

* update components dependent on button ([08ca40f](https://github.com/uzh-bf/design-system/commit/08ca40fa2c00e28fe555c41a74455bb2436367b0))
* update linting configuration to exclude shadcn and generate files and fix remaining issues ([#137](https://github.com/uzh-bf/design-system/issues/137)) ([4dbdb65](https://github.com/uzh-bf/design-system/commit/4dbdb6582d642d2c19703ac0dfb45dcedd1ee5df))

## [3.0.0-alpha.61](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.60...v3.0.0-alpha.61) (2025-02-25)


### Enhancements

* **Dropdown:** add possibility to disable single elements in dropdown component ([4b3ab80](https://github.com/uzh-bf/design-system/commit/4b3ab805bd331f75bc94e3520c4a30d5bcaabcce))

## [3.0.0-alpha.60](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.59...v3.0.0-alpha.60) (2025-02-25)


### Enhancements

* add support for icons and tooltips on select and dropdown items ([35b6d16](https://github.com/uzh-bf/design-system/commit/35b6d1651a326d0fc8970536dd1ef0bd860bd4de))

## [3.0.0-alpha.59](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.58...v3.0.0-alpha.59) (2025-02-24)


### Bug Fixes

* **Navigation:** add missing notification badge on dropdown trigger ([2fb9d41](https://github.com/uzh-bf/design-system/commit/2fb9d411557698d36b610ff7edaa36ebf2fb174d))

## [3.0.0-alpha.58](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.57...v3.0.0-alpha.58) (2025-02-24)


### Enhancements

* **Navigation:** add optional badge and notification components to dropdown menu items ([903bf04](https://github.com/uzh-bf/design-system/commit/903bf04426bb5f20809b61f9ac9f478670c91818))

## [3.0.0-alpha.57](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.56...v3.0.0-alpha.57) (2025-02-05)


### Bug Fixes

* **Tabs:** keys should not be passed to components as attributes ([fa72fe1](https://github.com/uzh-bf/design-system/commit/fa72fe16a8865784010d464b184dc8b3e2118a49))


### Other

* **Slider:** do not show lock icon on compact sliders ([068c0d1](https://github.com/uzh-bf/design-system/commit/068c0d1384c8e534e01058ca221be274b01747ed))

## [3.0.0-alpha.56](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.55...v3.0.0-alpha.56) (2025-02-03)


### Enhancements

* **Checkbox:** add possibility to override default styling with custom styles attribute ([076427e](https://github.com/uzh-bf/design-system/commit/076427e3ee4253831145d49a40ec8e6e35585afb))

## [3.0.0-alpha.55](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.54...v3.0.0-alpha.55) (2025-01-31)


### Enhancements

* **Progress:** extend progress component to support stacked progress bars ([ae8e0aa](https://github.com/uzh-bf/design-system/commit/ae8e0aa9d9fb2258d47f18b1636990d4994a5354))

## [3.0.0-alpha.54](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.53...v3.0.0-alpha.54) (2025-01-30)


### Bug Fixes

* **Slider:** pass correct data attribute to slider thumb component ([2575c1b](https://github.com/uzh-bf/design-system/commit/2575c1b8214780d06dc317cf295a08e728392ff6))

## [3.0.0-alpha.53](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.52...v3.0.0-alpha.53) (2025-01-30)


### Other

* **Slider:** add data testing attributes to slider thumb ([9399989](https://github.com/uzh-bf/design-system/commit/9399989b9e673b2363b9f21d5f68dedbc8f4d1b7))

## [3.0.0-alpha.52](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.51...v3.0.0-alpha.52) (2025-01-30)


### Other

* update auto-generated type files ([98530f9](https://github.com/uzh-bf/design-system/commit/98530f9c4193da37904d091258e17fea5208f1f5))

## [3.0.0-alpha.51](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.50...v3.0.0-alpha.51) (2025-01-30)


### Enhancements

* ***NumberField:** add optional unit attribute to all number field components ([da1946e](https://github.com/uzh-bf/design-system/commit/da1946e2382628389765a33ef9b2bc75f28d0f85))

## [3.0.0-alpha.50](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.49...v3.0.0-alpha.50) (2025-01-30)


### Other

* **Modal:** update example cases with case of styled trigger component ([25a56bd](https://github.com/uzh-bf/design-system/commit/25a56bdedebe4837b4d57db4cfe93f4842f6f32e))


### Enhancements

* **Slider:** add compact version of slider with basic styling ([2a3c2cc](https://github.com/uzh-bf/design-system/commit/2a3c2cccea2e66585e10db0a32a31bb328f96463))

## [3.0.0-alpha.49](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.48...v3.0.0-alpha.49) (2025-01-22)


### Enhancements

* **Navigation:** add optional notification badge to navigation button items ([6d3323e](https://github.com/uzh-bf/design-system/commit/6d3323ec9f104322b3a937466a858d133d7d7b35))

## [3.0.0-alpha.48](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.47...v3.0.0-alpha.48) (2025-01-21)


### Bug Fixes

* **Modal:** pass optional event handlers to all onClick functions ([f7e1449](https://github.com/uzh-bf/design-system/commit/f7e1449eee11b62d260be90863f2307c69e4cb48))

## [3.0.0-alpha.47](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.46...v3.0.0-alpha.47) (2025-01-20)


### Enhancements

* **Navigation:** add optional style attributes to all navigation components ([93dfff3](https://github.com/uzh-bf/design-system/commit/93dfff34764dfae66091f0b4e8733c8e7693b0ac))

## [3.0.0-alpha.46](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.45...v3.0.0-alpha.46) (2025-01-20)


### Features

* **Navigation:** replace navigation component through new and improved menubar-based implementation ([cfb3462](https://github.com/uzh-bf/design-system/commit/cfb3462bd96b3d8685785104231463029f84bd43))

## [3.0.0-alpha.45](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.44...v3.0.0-alpha.45) (2025-01-17)


### Bug Fixes

* update missing menubar type in shadcn ([014c1a4](https://github.com/uzh-bf/design-system/commit/014c1a47059093268482209b5aa51d3477ae33bc))

## [3.0.0-alpha.44](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.43...v3.0.0-alpha.44) (2025-01-17)


### Bug Fixes

* resolve build errors by adding component type to shadcn menubar ([4658f5a](https://github.com/uzh-bf/design-system/commit/4658f5ac4a430705c0df4a1060d93ec829069152))

## [3.0.0-alpha.43](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.42...v3.0.0-alpha.43) (2025-01-17)


### Bug Fixes

* add menubar to shadcn component exports ([ef7ac49](https://github.com/uzh-bf/design-system/commit/ef7ac49d464246ade052ee850ca9605f916b57fa))

## [3.0.0-alpha.42](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.41...v3.0.0-alpha.42) (2025-01-15)


### Bug Fixes

* **Select:** make sure label is shown on trigger instead of value after selection ([f10abe2](https://github.com/uzh-bf/design-system/commit/f10abe22afad63f7c8717c4c9a24311882de227d))

## [3.0.0-alpha.41](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.40...v3.0.0-alpha.41) (2025-01-15)


### Refactors

* **Select:** move fixing style to trigger level to allow overrides with custom styles ([854ce2d](https://github.com/uzh-bf/design-system/commit/854ce2d75d4790b75cf9abaccafdc26e29ac232e))

## [3.0.0-alpha.40](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.39...v3.0.0-alpha.40) (2025-01-15)


### Bug Fixes

* **Select:** ensure that trigger text is always aligned to the left ([9b5b0a1](https://github.com/uzh-bf/design-system/commit/9b5b0a1272ad7468ae20ffc7086f0175b9a0743b))

## [3.0.0-alpha.39](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.38...v3.0.0-alpha.39) (2025-01-08)


### Bug Fixes

* **Progress:** add missing className to background of progress component ([3b701bb](https://github.com/uzh-bf/design-system/commit/3b701bb00d8b7b1f1beaf8c94aeb2ffc50b30d96))

## [3.0.0-alpha.38](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.37...v3.0.0-alpha.38) (2025-01-08)


### Bug Fixes

* **forms/SelectField:** make value optional and show placeholder if not set ([b96850f](https://github.com/uzh-bf/design-system/commit/b96850fe624b2c80a737e540023421a65f022b9c))

## [3.0.0-alpha.37](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.36...v3.0.0-alpha.37) (2025-01-01)


### Enhancements

* **Select:** allow passing react nodes as labels to select component items ([8765e9c](https://github.com/uzh-bf/design-system/commit/8765e9cb23555cf265304b05525a991a2c6cab48))

## [3.0.0-alpha.36](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.35...v3.0.0-alpha.36) (2024-12-23)


### Bug Fixes

* **Collapsible:** ensure that bottom margin is not set below chevron icon ([bd34379](https://github.com/uzh-bf/design-system/commit/bd343791b1b23951919b1f19cdf2d25ae2ae647a))


### Enhancements

* **Navigation:** allow react nodes as labels on navigation button items ([9458ba6](https://github.com/uzh-bf/design-system/commit/9458ba68f68558443d2864aeabd3820728a4d634))

## [3.0.0-alpha.35](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.34...v3.0.0-alpha.35) (2024-11-25)


### Bug Fixes

* **packages/design-system:** field can be undefined in TextareaField ([70db230](https://github.com/uzh-bf/design-system/commit/70db2304f1bd3ba7c8975142a053988552a0f692))

## [3.0.0-alpha.34](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.33...v3.0.0-alpha.34) (2024-11-08)


### Enhancements

* **Workflow:** add error styling to workflow items ([26c629e](https://github.com/uzh-bf/design-system/commit/26c629e191ce0728601484ae0f1c9ce031539cd6))

## [3.0.0-alpha.33](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.32...v3.0.0-alpha.33) (2024-11-08)


### Bug Fixes

* **Workflow:** ensure that resolved steps are rendered correctly in the presence of tooltip symbol ([0a6c520](https://github.com/uzh-bf/design-system/commit/0a6c5205a1552a8afc666dc9975d1e4cca742ab6))

## [3.0.0-alpha.32](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.31...v3.0.0-alpha.32) (2024-10-10)


### Enhancements

* **Toast:** generalize interface to use arbitrary open attribute and on close function ([ace91f7](https://github.com/uzh-bf/design-system/commit/ace91f7fec0561e7b6868b0a5975c4468892897d))

## [3.0.0-alpha.31](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.30...v3.0.0-alpha.31) (2024-10-05)


### Features

* introduce new select field based on shadcn implementation with custom interfaces ([#134](https://github.com/uzh-bf/design-system/issues/134)) ([808b052](https://github.com/uzh-bf/design-system/commit/808b052e1f0806c8aa9ca48416fb9e40f0ee22bd))

## [3.0.0-alpha.30](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.29...v3.0.0-alpha.30) (2024-10-04)


### Other

* **Modal:** improve styling of content component to adapt dynamically to content height ([8046f16](https://github.com/uzh-bf/design-system/commit/8046f16af44d4f9464f95fa7eae9b584180e4bd8))

## [3.0.0-alpha.29](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.28...v3.0.0-alpha.29) (2024-09-09)


### Other

* add maximum width to tooltips of form components and errors ([#133](https://github.com/uzh-bf/design-system/issues/133)) ([8ff9e7b](https://github.com/uzh-bf/design-system/commit/8ff9e7bb03d8291272a625f8250f5809788c2d9b))

## [3.0.0-alpha.28](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.27...v3.0.0-alpha.28) (2024-09-09)


### Enhancements

* **Switch:** show lock on switch thumb component when disabled ([0f779c4](https://github.com/uzh-bf/design-system/commit/0f779c49108bdf192bbb991a6439e172ed3701a0))

## [3.0.0-alpha.27](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.26...v3.0.0-alpha.27) (2024-09-04)


### Enhancements

* **Toast:** hide dismissible button on toast and show with group hover ([#132](https://github.com/uzh-bf/design-system/issues/132)) ([4888814](https://github.com/uzh-bf/design-system/commit/4888814a49233a924fd3a6cb8a3833298aad234d))

## [3.0.0-alpha.26](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.25...v3.0.0-alpha.26) (2024-09-03)


### Bug Fixes

* add containerClassName on table ([438c0e2](https://github.com/uzh-bf/design-system/commit/438c0e2f7dedcb8d78cac7b687f481b0ae70d8cd))


### Other

* regenerate types ([2119e9c](https://github.com/uzh-bf/design-system/commit/2119e9c4ae8388050ec36ecffdafe683b59d0c8f))

## [3.0.0-alpha.25](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.24...v3.0.0-alpha.25) (2024-08-31)


### Bug Fixes

* do not include preflight in style.css, upgrade turbo and pin latest pnpm ([59fc18f](https://github.com/uzh-bf/design-system/commit/59fc18f32b5039adecd39becf7435f696b92788e))

## [3.0.0-alpha.24](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.23...v3.0.0-alpha.24) (2024-08-30)


### Enhancements

* **ColorPicker:** additional positions for color picker modal layout ([265a2b0](https://github.com/uzh-bf/design-system/commit/265a2b06806a3deccbf5523136b8e415b3e8d105))

## [3.0.0-alpha.23](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.22...v3.0.0-alpha.23) (2024-08-29)


### Enhancements

* **ColorPicker:** include label and styling for color picker component and formik wrapper ([#130](https://github.com/uzh-bf/design-system/issues/130)) ([222e58b](https://github.com/uzh-bf/design-system/commit/222e58bbadcbe2e8a7dac6d781a664f077c02e54))

## [3.0.0-alpha.22](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.21...v3.0.0-alpha.22) (2024-08-20)


### Bug Fixes

* **forms/TextareaField:** fix styling of input field ([15b6b30](https://github.com/uzh-bf/design-system/commit/15b6b30e67df73ce81e40a2b9768e07869154dc3))

## [3.0.0-alpha.21](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.20...v3.0.0-alpha.21) (2024-08-16)


### Bug Fixes

* **forms/FormikDateChanger:** add missing export for date changer component ([2409764](https://github.com/uzh-bf/design-system/commit/24097647837ef7662ba07f56e8a902dcfb38a3f9))

## [3.0.0-alpha.20](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.19...v3.0.0-alpha.20) (2024-08-16)


### Refactors

* replace old formik components through new versions ([#128](https://github.com/uzh-bf/design-system/issues/128)) ([6b8c390](https://github.com/uzh-bf/design-system/commit/6b8c390288bd4f2b1d41e8b01eff467e0b99fc6f))

## [3.0.0-alpha.19](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.18...v3.0.0-alpha.19) (2024-08-16)


### Bug Fixes

* **Switch:** add tooltip styling for switch component ([8779313](https://github.com/uzh-bf/design-system/commit/8779313b0d84f2cb8018757969ca2f7d5c82bd27))


### Other

* add missing export for new formik color picker ([2c68f4b](https://github.com/uzh-bf/design-system/commit/2c68f4ba49b1326701ada9f8803c6ae4829d70df))

## [3.0.0-alpha.18](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.17...v3.0.0-alpha.18) (2024-08-15)


### Enhancements

* **forms/NewFormikSwitchField:** add option for left positioning of switch label ([#127](https://github.com/uzh-bf/design-system/issues/127)) ([9ccf575](https://github.com/uzh-bf/design-system/commit/9ccf57585c59c4a81bd1be3222cf4a81d2c5ac0f))

## [3.0.0-alpha.17](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.16...v3.0.0-alpha.17) (2024-08-15)


### Refactors

* define unified form labels for all new formik fields ([#126](https://github.com/uzh-bf/design-system/issues/126)) ([5c5b27e](https://github.com/uzh-bf/design-system/commit/5c5b27ed64811fcc4b6ca1815208208113121abc))

## [3.0.0-alpha.16](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.15...v3.0.0-alpha.16) (2024-08-15)


### Enhancements

* ***TextField:** add icons to text fields with flexible functionality ([#125](https://github.com/uzh-bf/design-system/issues/125)) ([6b6511d](https://github.com/uzh-bf/design-system/commit/6b6511dd48ffaea5686c82ef4715bfbd4578c620))

## [3.0.0-alpha.15](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.14...v3.0.0-alpha.15) (2024-08-15)


### Bug Fixes

* **design-system:** add primary and secondary colors and shadcn colors to constants file ([2234686](https://github.com/uzh-bf/design-system/commit/2234686a8db958c32bc358ec69d9f6005f9360c8))

## [3.0.0-alpha.14](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.13...v3.0.0-alpha.14) (2024-08-13)


### Bug Fixes

* resolve typo in component name for formik number field ([9bba247](https://github.com/uzh-bf/design-system/commit/9bba247dace1ea97e3550069095f939db0771bac))

## [3.0.0-alpha.13](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.12...v3.0.0-alpha.13) (2024-08-12)


### Bug Fixes

* **forms/NewFormikSelectField:** ensure that cursor does not show pointer over disabled elements ([a7dd924](https://github.com/uzh-bf/design-system/commit/a7dd924258f411fb66c732ebc55e8cef4ad59331))

## [3.0.0-alpha.12](https://github.com/uzh-bf/design-system/compare/v2.14.0...v3.0.0-alpha.12) (2024-08-12)

## [3.0.0-alpha.11](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.10...v3.0.0-alpha.11) (2024-08-09)


### Bug Fixes

* add formik to external deps ([0528ef0](https://github.com/uzh-bf/design-system/commit/0528ef09f0cd1934766703ac632b0f52e90398be))


### Other

* **release:** 3.0.0-alpha.11 ([b9b9d57](https://github.com/uzh-bf/design-system/commit/b9b9d57c5a59d45e402a8a5ea0245f5e4796bcd2))

## [3.0.0-alpha.10](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.9...v3.0.0-alpha.10) (2024-08-09)


### Build and CI

* remove format check step ([d14b875](https://github.com/uzh-bf/design-system/commit/d14b8751b2ec25e28aa6004bc01f6bea68619c51))


### Dependencies

* update formik peer dep ([5c12e46](https://github.com/uzh-bf/design-system/commit/5c12e46b7c308f6a43dde8d983336c6097204bb9))
* update peer deps ([8322a68](https://github.com/uzh-bf/design-system/commit/8322a6893799461feab5396957f56860eec0e806))


### Other

* **release:** 3.0.0-alpha.10 ([fdeef41](https://github.com/uzh-bf/design-system/commit/fdeef41eff9ff620da065ba8add401f522838316))

## [3.0.0-alpha.9](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.8...v3.0.0-alpha.9) (2024-08-09)


### Other

* reformat and make formatting not fail build ([0c2ee82](https://github.com/uzh-bf/design-system/commit/0c2ee82a414269e480331e86ba0b47a2a8b2a521))
* **release:** 3.0.0-alpha.9 ([5bb4ac3](https://github.com/uzh-bf/design-system/commit/5bb4ac3081f211a7b6603a1c23fdae1dac63b5f1))

## [3.0.0-alpha.8](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.7...v3.0.0-alpha.8) (2024-08-09)


### Bug Fixes

* add removed tailwindcss radix plugin again ([2ec7b62](https://github.com/uzh-bf/design-system/commit/2ec7b62cfed1113c4bf5711861fb9ac89456c292))


### Other

* **release:** 3.0.0-alpha.8 ([4293c50](https://github.com/uzh-bf/design-system/commit/4293c50499946712b8707b12b45ed5419b0225fd))

## [3.0.0-alpha.7](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.6...v3.0.0-alpha.7) (2024-08-09)


### Bug Fixes

* add constants to build ([19fcdcd](https://github.com/uzh-bf/design-system/commit/19fcdcde78644b79e3e81ec622119030149984e3))


### Other

* **release:** 3.0.0-alpha.7 ([c4e0e34](https://github.com/uzh-bf/design-system/commit/c4e0e340972cb4e6987efddaf574a7d2777a9509))

## [3.0.0-alpha.6](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.5...v3.0.0-alpha.6) (2024-08-09)


### Bug Fixes

* ensure that css is also built ([4cd04e1](https://github.com/uzh-bf/design-system/commit/4cd04e1ae476b31cb20e9b59b6cff2439ccb3f70))


### Other

* **release:** 3.0.0-alpha.6 ([1774337](https://github.com/uzh-bf/design-system/commit/17743376b97fbb7798e4c979c0d05149c730218c))

## [3.0.0-alpha.5](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.4...v3.0.0-alpha.5) (2024-08-09)


### Other

* do not format types/ dir ([9e43fb4](https://github.com/uzh-bf/design-system/commit/9e43fb4abf8aaf1d93df1266eeb52c00e34f6f2f))
* **release:** 3.0.0-alpha.5 ([a948375](https://github.com/uzh-bf/design-system/commit/a948375aaa0d3b9a70e6975968624ae31167a350))

## [3.0.0-alpha.4](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.3...v3.0.0-alpha.4) (2024-08-09)


### Other

* **release:** 3.0.0-alpha.4 ([24c8439](https://github.com/uzh-bf/design-system/commit/24c8439cdf36ff64f50fb8358520fabfd5b4a8e1))
* rollup types and generate types directory ([caa3258](https://github.com/uzh-bf/design-system/commit/caa325826563028f41225455603c57afe4e78e74))

## [3.0.0-alpha.3](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.2...v3.0.0-alpha.3) (2024-08-08)


### Build and CI

* ensure d.ts files are built ([54723ac](https://github.com/uzh-bf/design-system/commit/54723accb5dfe54fe35b30fbc3bffb5a6bee9815))


### Other

* fix versioning config ([8fc004f](https://github.com/uzh-bf/design-system/commit/8fc004ffbffd46621da3742ddcb70f8ae9e175f4))
* **release:** 3.0.0-alpha.3 ([05d1f6d](https://github.com/uzh-bf/design-system/commit/05d1f6d4cf67248ce12a36189cff7a1b7bee94a4))

## [3.0.0-alpha.2](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.1...v3.0.0-alpha.2) (2024-08-08)


### Other

* **release:** 3.0.0-alpha.2 ([9da67ae](https://github.com/uzh-bf/design-system/commit/9da67aeb8c690605035eb175e9ae7f86c0483c2c))

## [3.0.0-alpha.1](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.0...v3.0.0-alpha.1) (2024-08-08)


### Other

* fix formatting ([17d8751](https://github.com/uzh-bf/design-system/commit/17d87511c625101e3aa6780c99e9ca6b379fe31a))
* **release:** 3.0.0-alpha.1 ([cc342c5](https://github.com/uzh-bf/design-system/commit/cc342c53aadb1d1ea3c3b3632b06049bdeea6408))

## [3.0.0-alpha.0](https://github.com/uzh-bf/design-system/compare/v2.13.3...v3.0.0-alpha.0) (2024-08-08)


### Features

* transform to monorepo and prepare for web components ([#75](https://github.com/uzh-bf/design-system/issues/75)) ([557b339](https://github.com/uzh-bf/design-system/commit/557b339e6e0e8da9f3a73aa05854a5c9f6b4b1e9))


### Refactors

* convert to PNPM ([#118](https://github.com/uzh-bf/design-system/issues/118)) ([80aa2b9](https://github.com/uzh-bf/design-system/commit/80aa2b923458f1af68080b2207c78c5f2bdfe9ab))


### Enhancements

* add shadcn accordion ([1d7cbc1](https://github.com/uzh-bf/design-system/commit/1d7cbc1f8455bd80d9453490f61e07fe9b4ed35a))
* add shadcn components and initial set of stories ([#121](https://github.com/uzh-bf/design-system/issues/121)) ([f84f0f0](https://github.com/uzh-bf/design-system/commit/f84f0f0a169d0e6f5608de6b8a76d991a6100ed9))
* migrate design-system package to vite bundler and integrate shadcn ([#76](https://github.com/uzh-bf/design-system/issues/76)) ([81e0dd6](https://github.com/uzh-bf/design-system/commit/81e0dd64b1a69ea34febc86fefedc1b0123c4162)), closes [#119](https://github.com/uzh-bf/design-system/issues/119)


### Build and CI

* make build independent of lint step ([02c3a21](https://github.com/uzh-bf/design-system/commit/02c3a214543f8c9c31bb972b72dca49f61669c05))
* update publish workflow to publish design system build ([6486aa7](https://github.com/uzh-bf/design-system/commit/6486aa75292e73d7043b3e31a3ca7f186357b950))
* update ts build configuration for .d.ts generation ([#122](https://github.com/uzh-bf/design-system/issues/122)) ([a856592](https://github.com/uzh-bf/design-system/commit/a8565928915ffeebf895c8f2b4d3dfc5f8f8b38b))


### Other

* extend versionrc ([da2e3b9](https://github.com/uzh-bf/design-system/commit/da2e3b9f42adc72dfa302428d3d995924069a008))
* **release:** 3.0.0-alpha.0 ([872ccdc](https://github.com/uzh-bf/design-system/commit/872ccdc641f332d926108fc2c05a8021a54858dd))

## [2.14.0](https://github.com/uzh-bf/design-system/compare/v2.13.3...v2.14.0) (2024-08-12)


### Other

* **forms/NewFormikDateField:** add option to set field touched directly on change ([bb4072c](https://github.com/uzh-bf/design-system/commit/bb4072c2733c1d8a701a0968d572d9ae14f7fdf9))



## [3.0.0-alpha.11](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.10...v3.0.0-alpha.11) (2024-08-09)


### Bug Fixes

* add formik to external deps ([0528ef0](https://github.com/uzh-bf/design-system/commit/0528ef09f0cd1934766703ac632b0f52e90398be))

## [3.0.0-alpha.10](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.9...v3.0.0-alpha.10) (2024-08-09)


### Build and CI

* remove format check step ([d14b875](https://github.com/uzh-bf/design-system/commit/d14b8751b2ec25e28aa6004bc01f6bea68619c51))


### Dependencies

* update formik peer dep ([5c12e46](https://github.com/uzh-bf/design-system/commit/5c12e46b7c308f6a43dde8d983336c6097204bb9))
* update peer deps ([8322a68](https://github.com/uzh-bf/design-system/commit/8322a6893799461feab5396957f56860eec0e806))

## [3.0.0-alpha.9](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.8...v3.0.0-alpha.9) (2024-08-09)


### Other

* reformat and make formatting not fail build ([0c2ee82](https://github.com/uzh-bf/design-system/commit/0c2ee82a414269e480331e86ba0b47a2a8b2a521))

## [3.0.0-alpha.8](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.7...v3.0.0-alpha.8) (2024-08-09)


### Bug Fixes

* add removed tailwindcss radix plugin again ([2ec7b62](https://github.com/uzh-bf/design-system/commit/2ec7b62cfed1113c4bf5711861fb9ac89456c292))

## [3.0.0-alpha.7](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.6...v3.0.0-alpha.7) (2024-08-09)


### Bug Fixes

* add constants to build ([19fcdcd](https://github.com/uzh-bf/design-system/commit/19fcdcde78644b79e3e81ec622119030149984e3))

## [3.0.0-alpha.6](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.5...v3.0.0-alpha.6) (2024-08-09)


### Bug Fixes

* ensure that css is also built ([4cd04e1](https://github.com/uzh-bf/design-system/commit/4cd04e1ae476b31cb20e9b59b6cff2439ccb3f70))

## [3.0.0-alpha.5](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.4...v3.0.0-alpha.5) (2024-08-09)


### Other

* do not format types/ dir ([9e43fb4](https://github.com/uzh-bf/design-system/commit/9e43fb4abf8aaf1d93df1266eeb52c00e34f6f2f))

## [3.0.0-alpha.4](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.3...v3.0.0-alpha.4) (2024-08-09)


### Other

* rollup types and generate types directory ([caa3258](https://github.com/uzh-bf/design-system/commit/caa325826563028f41225455603c57afe4e78e74))

## [3.0.0-alpha.3](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.2...v3.0.0-alpha.3) (2024-08-08)


### Other

* fix versioning config ([8fc004f](https://github.com/uzh-bf/design-system/commit/8fc004ffbffd46621da3742ddcb70f8ae9e175f4))


### Build and CI

* ensure d.ts files are built ([54723ac](https://github.com/uzh-bf/design-system/commit/54723accb5dfe54fe35b30fbc3bffb5a6bee9815))

## [3.0.0-alpha.2](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.1...v3.0.0-alpha.2) (2024-08-08)

## [3.0.0-alpha.1](https://github.com/uzh-bf/design-system/compare/v3.0.0-alpha.0...v3.0.0-alpha.1) (2024-08-08)


### Other

* fix formatting ([17d8751](https://github.com/uzh-bf/design-system/commit/17d87511c625101e3aa6780c99e9ca6b379fe31a))

## [3.0.0-alpha.0](https://github.com/uzh-bf/design-system/compare/v2.13.3...v3.0.0-alpha.0) (2024-08-08)

### Features

* transform to monorepo and prepare for web components ([#75](https://github.com/uzh-bf/design-system/issues/75)) ([557b339](https://github.com/uzh-bf/design-system/commit/557b339e6e0e8da9f3a73aa05854a5c9f6b4b1e9))


### Refactors

* convert to PNPM ([#118](https://github.com/uzh-bf/design-system/issues/118)) ([80aa2b9](https://github.com/uzh-bf/design-system/commit/80aa2b923458f1af68080b2207c78c5f2bdfe9ab))


### Enhancements

* add shadcn accordion ([1d7cbc1](https://github.com/uzh-bf/design-system/commit/1d7cbc1f8455bd80d9453490f61e07fe9b4ed35a))
* add shadcn components and initial set of stories ([#121](https://github.com/uzh-bf/design-system/issues/121)) ([f84f0f0](https://github.com/uzh-bf/design-system/commit/f84f0f0a169d0e6f5608de6b8a76d991a6100ed9))
* migrate design-system package to vite bundler and integrate shadcn ([#76](https://github.com/uzh-bf/design-system/issues/76)) ([81e0dd6](https://github.com/uzh-bf/design-system/commit/81e0dd64b1a69ea34febc86fefedc1b0123c4162)), closes [#119](https://github.com/uzh-bf/design-system/issues/119)


### Build and CI

* make build independent of lint step ([02c3a21](https://github.com/uzh-bf/design-system/commit/02c3a214543f8c9c31bb972b72dca49f61669c05))
* update publish workflow to publish design system build ([6486aa7](https://github.com/uzh-bf/design-system/commit/6486aa75292e73d7043b3e31a3ca7f186357b950))
* update ts build configuration for .d.ts generation ([#122](https://github.com/uzh-bf/design-system/issues/122)) ([a856592](https://github.com/uzh-bf/design-system/commit/a8565928915ffeebf895c8f2b4d3dfc5f8f8b38b))


### Other

* extend versionrc ([da2e3b9](https://github.com/uzh-bf/design-system/commit/da2e3b9f42adc72dfa302428d3d995924069a008))

## [2.13.3](https://github.com/uzh-bf/design-system/compare/v2.13.2...v2.13.3) (2024-07-22)


### Bug Fixes

* ensure that text color of input fields and placeholders is different ([d4b6fbb](https://github.com/uzh-bf/design-system/commit/d4b6fbb24eb629498f16622673ce728065bc3566))
* **forms/NewFormikNumberField:** ensure that default label is small for number field ([b7577d6](https://github.com/uzh-bf/design-system/commit/b7577d619be7da750f11de6cc8a030267778dc87))

## [2.13.2](https://github.com/uzh-bf/design-system/compare/v2.13.1...v2.13.2) (2024-07-21)


### Bug Fixes

* **forms/NewFormikDateField:** fix styling of label for formik date field and color picker ([ff80ac1](https://github.com/uzh-bf/design-system/commit/ff80ac1c1e89f126ade8e780ee4feee28ca8c952))

## [2.13.1](https://github.com/uzh-bf/design-system/compare/v2.13.0...v2.13.1) (2024-07-19)


### Bug Fixes

* ensure that input field components are full width by default ([#114](https://github.com/uzh-bf/design-system/issues/114)) ([95dc393](https://github.com/uzh-bf/design-system/commit/95dc393a91b0cf9e47e3cae8b9b5b156d3634b0a))

## [2.13.0](https://github.com/uzh-bf/design-system/compare/v2.12.0...v2.13.0) (2024-07-18)


### Features

* **forms/DateChanger:** implement date changer components with unified errors and labelling ([#111](https://github.com/uzh-bf/design-system/issues/111)) ([6b82fe0](https://github.com/uzh-bf/design-system/commit/6b82fe0021a86780410bc5a2497798f01403e273))
* **forms/FormikColorPicker:** generalize color picker and standardize styling with error and labels ([#113](https://github.com/uzh-bf/design-system/issues/113)) ([8cef39d](https://github.com/uzh-bf/design-system/commit/8cef39d4a7aa9bfc408af652504e1502656c7310))


### Bug Fixes

* **ColorPicker:** remove hardcoded text label ([5e47ebf](https://github.com/uzh-bf/design-system/commit/5e47ebf392b9dd33666386207d3ec5a919ddabc4))

## [2.12.0](https://github.com/uzh-bf/design-system/compare/v2.11.0...v2.12.0) (2024-07-18)


### Features

* **forms/FormikDateField:** add new formik date field with consistent styling and error messages ([#110](https://github.com/uzh-bf/design-system/issues/110)) ([d330a3f](https://github.com/uzh-bf/design-system/commit/d330a3f122e1ebd065f9acd3f470bbc110d1724c))
* **forms/FormikNumberField:** introduce new formik number field with unified errors and styling ([#109](https://github.com/uzh-bf/design-system/issues/109)) ([e70da1c](https://github.com/uzh-bf/design-system/commit/e70da1c61a0b556be56fe5acec9a9bb78838a6af))
* **forms/FormikPinField:** introduce new formik pin field component with unified errors and labelling ([#107](https://github.com/uzh-bf/design-system/issues/107)) ([8fded95](https://github.com/uzh-bf/design-system/commit/8fded9504775e735dc017090cf3b09551c3ca952))

## [2.11.0](https://github.com/uzh-bf/design-system/compare/v2.10.0...v2.11.0) (2024-07-17)


### Features

* **forms/Select*:** extend all select fields to support groups ([#105](https://github.com/uzh-bf/design-system/issues/105)) ([5a92307](https://github.com/uzh-bf/design-system/commit/5a923072db81c58ebbe9c5cd9e959871ee81d25e))

## [2.10.0](https://github.com/uzh-bf/design-system/compare/v2.9.0...v2.10.0) (2024-07-17)


### Features

* **formst/SelectField:** add new select field component with corresponding formik wrapper component ([#104](https://github.com/uzh-bf/design-system/issues/104)) ([ac74e58](https://github.com/uzh-bf/design-system/commit/ac74e586e9dc199f7ee1d5600eb532be172b4175))
* **Switch:** introduce enhanced switch and new formik switch field components ([#102](https://github.com/uzh-bf/design-system/issues/102)) ([426b78d](https://github.com/uzh-bf/design-system/commit/426b78da4086c9adbb8d773f7797554a896f9fa6))


### Bug Fixes

* remove ineffective styles across different components ([5520b16](https://github.com/uzh-bf/design-system/commit/5520b16f45ec82379b1e6d77fdfdc18fbfc1e283))

## [2.9.0](https://github.com/uzh-bf/design-system/compare/v2.8.1...v2.9.0) (2024-07-17)


### Features

* **forms/NewFormikTextField:** add simplified formik text field with enhanced error illustration ([#99](https://github.com/uzh-bf/design-system/issues/99)) ([56f95a4](https://github.com/uzh-bf/design-system/commit/56f95a4e525b1c014adbddc193c18ae60016b242))
* **forms/TextareaField:** add new textarea field and corresponding formik component ([#101](https://github.com/uzh-bf/design-system/issues/101)) ([a3e7192](https://github.com/uzh-bf/design-system/commit/a3e7192e58c1fe131a89fe9ed4764fef7f1ecaf1))

## [2.8.1](https://github.com/uzh-bf/design-system/compare/v2.8.0...v2.8.1) (2024-07-16)


### Bug Fixes

* **Tooltip:** ensure that tooltip also accepts zero delay ([6ab8a6d](https://github.com/uzh-bf/design-system/commit/6ab8a6dbec8b2734ac85eebce45da8e76bd68f78))

## [2.8.0](https://github.com/uzh-bf/design-system/compare/v2.7.1...v2.8.0) (2024-07-15)


### Features

* ensure that hover styles are not applied on mobile devices ([e9573dc](https://github.com/uzh-bf/design-system/commit/e9573dcacc51f9319d7d13d7d85cba90e9e46330))

## [2.7.1](https://github.com/uzh-bf/design-system/compare/v2.7.0...v2.7.1) (2024-07-15)


### Bug Fixes

* **forms/FormikNumberField:** add missing example for number field validation ([fd9d457](https://github.com/uzh-bf/design-system/commit/fd9d457ed4e83f5e576c4acf8b3b796ec38be019))
* **Switch:** pass disabled prop correctly to radix switch component ([714742f](https://github.com/uzh-bf/design-system/commit/714742f1e99a5be4cc6fb685ea79f9cb16897227))

## [2.7.0](https://github.com/uzh-bf/design-system/compare/v2.6.0...v2.7.0) (2024-05-16)


### Features

* ***NumberField:** add possibility to specify minimum and maximum values ([#89](https://github.com/uzh-bf/design-system/issues/89)) ([1181c96](https://github.com/uzh-bf/design-system/commit/1181c964182cd919423f486743452ec32814b717))


### Bug Fixes

* **NumberField:** add missing docstring to component ([7ac34ea](https://github.com/uzh-bf/design-system/commit/7ac34eafe22a92fda9090503292b2e0d666d6dc3))

## [2.6.0](https://github.com/uzh-bf/design-system/compare/v2.5.2...v2.6.0) (2024-05-16)


### Features

* **Switch:** add undefined switch state with corresponding UI state ([8fc1a8f](https://github.com/uzh-bf/design-system/commit/8fc1a8f83596f1007d6ed27c5f769382e00687a7))

## [2.5.2](https://github.com/uzh-bf/design-system/compare/v2.5.1...v2.5.2) (2024-05-02)


### Bug Fixes

* **Checkbox:** ensure that checkbox cannot be compressed through label size ([#85](https://github.com/uzh-bf/design-system/issues/85)) ([c0ca56b](https://github.com/uzh-bf/design-system/commit/c0ca56bc3c4a1fa7cd5766816a481e0fc92203a4))

## [2.5.1](https://github.com/uzh-bf/design-system/compare/v2.5.0...v2.5.1) (2024-02-18)


### Bug Fixes

* **Dropdown:** data attributes for items should be passed on to item component ([037276d](https://github.com/uzh-bf/design-system/commit/037276d66a187485c947fb382d367a12d007d142))

## [2.5.0](https://github.com/uzh-bf/design-system/compare/v2.4.11...v2.5.0) (2024-02-17)


### Features

* **Dropdown:** restyle dropdown menu with modern appearance ([#82](https://github.com/uzh-bf/design-system/issues/82)) ([b5cb846](https://github.com/uzh-bf/design-system/commit/b5cb846b21c0329ba4a6bbf7638c00d5c9bc2cc4))

## [2.4.11](https://github.com/uzh-bf/design-system/compare/v2.4.10...v2.4.11) (2024-02-17)


### Bug Fixes

* **Tabs:** add possibility to define tab header through children ([d87420d](https://github.com/uzh-bf/design-system/commit/d87420d16bf0d939f545b013f15a6aae3429bdc8))

## [2.4.10](https://github.com/uzh-bf/design-system/compare/v2.4.8...v2.4.10) (2024-02-08)


### Bug Fixes

* **StepProgress:** ensure that undefined value is treated correctly ([7bf2a94](https://github.com/uzh-bf/design-system/commit/7bf2a94c49dd953ff6b3517ada13a5d3e25f5961))


### Miscellaneous Chores

* release 2.4.10 ([aa5735e](https://github.com/uzh-bf/design-system/commit/aa5735ee10f60ab76630e14139e39b1e587e2e00))
* release 2.4.9 ([28c675c](https://github.com/uzh-bf/design-system/commit/28c675c108f0b22855eefdb59c0ff11bece9db63))

### [2.4.9](https://github.com/uzh-bf/design-system/compare/v2.4.8...v2.4.9) (2024-02-07)


### Enhancements

* **StepProgress:** make value for step progress optional ([cfc25dd](https://github.com/uzh-bf/design-system/commit/cfc25dd9097f3a4fbab2f53da796492b442d0d08))

## [2.4.8](https://github.com/uzh-bf/design-system/compare/v2.4.7...v2.4.8) (2024-01-27)


### Bug Fixes

* **StepProgress:** add data-cy to buttons ([4f76b19](https://github.com/uzh-bf/design-system/commit/4f76b19639d0f23f46324b0a309ee043e93d63ae))

### [2.4.7](https://github.com/uzh-bf/design-system/compare/v2.4.6...v2.4.7) (2023-12-21)


### Bug Fixes

* **Select:** ensure that options receive correct data testing attributes ([ce8401c](https://github.com/uzh-bf/design-system/commit/ce8401c1de42c730a5d77ab493bb6be55b15a49b))

### [2.4.6](https://github.com/uzh-bf/design-system/compare/v2.4.5...v2.4.6) (2023-12-01)


### Other

* **Modal:** add close, next and previous data attributes ([6d28ae1](https://github.com/uzh-bf/design-system/commit/6d28ae16c7e04947cc2327a69998f43333929c7f))

### [2.4.5](https://github.com/uzh-bf/design-system/compare/v2.4.4...v2.4.5) (2023-12-01)


### Other

* **Modal:** add more testing data attributes ([e5870d4](https://github.com/uzh-bf/design-system/commit/e5870d430c3dc44457438929838cb7e83d384b65))

### [2.4.4](https://github.com/uzh-bf/design-system/compare/v2.4.3...v2.4.4) (2023-12-01)


### Bug Fixes

* **ColorPicker:** prevent submit propagation of color picker change form ([c400a59](https://github.com/uzh-bf/design-system/commit/c400a59c89e9022fc0d2e4940b6b9b3df90f39c2))

### [2.4.3](https://github.com/uzh-bf/design-system/compare/v2.4.2...v2.4.3) (2023-11-06)


### Bug Fixes

* **Modal:** enable scroll for mobile device ([#74](https://github.com/uzh-bf/design-system/issues/74)) ([e98f5a9](https://github.com/uzh-bf/design-system/commit/e98f5a9754269f81dfa0b6511953fd0ba1ef7155))

### [2.4.2](https://github.com/uzh-bf/design-system/compare/v2.4.1...v2.4.2) (2023-11-01)


### Enhancements

* **CycleCountdown:** add terminal settings and size override ([5da00f5](https://github.com/uzh-bf/design-system/commit/5da00f5ff583a72151e0b1d584a9129438c118d0))
* **CycleProgress:** add possibility to override circle size ([ab37bb5](https://github.com/uzh-bf/design-system/commit/ab37bb523e3f988159002a97259dbf839637c9e5))

### [2.4.1](https://github.com/uzh-bf/design-system/compare/v2.4.0...v2.4.1) (2023-11-01)


### Other

* add missing component exports for CycleProgress and Countdown ([e97fed7](https://github.com/uzh-bf/design-system/commit/e97fed70937e82d9702512b5ac45eacdd8379219))

## [2.4.0](https://github.com/uzh-bf/design-system/compare/v2.3.0...v2.4.0) (2023-11-01)


### Features

* **CycleCountdown:** add cycle countdown component ([#73](https://github.com/uzh-bf/design-system/issues/73)) ([1d48fa4](https://github.com/uzh-bf/design-system/commit/1d48fa4f84e50fcb999ba96403a8fff8ae9f7d94))


### Bug Fixes

* **CycleProgress:** fix absolute positioning issues on cycle progress component ([a7175ec](https://github.com/uzh-bf/design-system/commit/a7175ec81746d2977526d5026c2fed5d590c7f6a))


### Other

* **Countdown:** add prop descriptions for countdown component ([daa67aa](https://github.com/uzh-bf/design-system/commit/daa67aae659c0a432c5ac6d4168d4ba679e0cd4c))
* remove react-countdown-circle-timer dependency ([35267a7](https://github.com/uzh-bf/design-system/commit/35267a71a7fed5a8e7304b26beb8d1c5d7fd49ff))

## [2.3.0](https://github.com/uzh-bf/design-system/compare/v2.2.0...v2.3.0) (2023-11-01)


### Features

* **Countdown:** add new countdown component based on react-countdown ([#72](https://github.com/uzh-bf/design-system/issues/72)) ([275a2cb](https://github.com/uzh-bf/design-system/commit/275a2cbc9564a84863a9fb988d1518b84745f1ac))

## [2.2.0](https://github.com/uzh-bf/design-system/compare/v2.1.13...v2.2.0) (2023-11-01)


### Features

* **CycleProgress:** add cycle progress component ([#71](https://github.com/uzh-bf/design-system/issues/71)) ([1d4923c](https://github.com/uzh-bf/design-system/commit/1d4923c82f6106ba39c55fbb9508448d4913aa25))

### [2.1.13](https://github.com/uzh-bf/design-system/compare/v2.1.12...v2.1.13) (2023-10-26)


### Enhancements

* **StepProgress:** add possibility to define asymmetric step offsets ([#70](https://github.com/uzh-bf/design-system/issues/70)) ([e0d2cad](https://github.com/uzh-bf/design-system/commit/e0d2cad56aefcf37cd35d6b5f6a8ebcfa8ccb255))

### [2.1.12](https://github.com/uzh-bf/design-system/compare/v2.1.11...v2.1.12) (2023-10-09)


### Enhancements

* **FormikTextField:** add possibility to pass error string to field with onChange function ([a3e08c7](https://github.com/uzh-bf/design-system/commit/a3e08c761943ddce7292c11e957b765068b80a2e))

### [2.1.11](https://github.com/uzh-bf/design-system/compare/v2.1.10...v2.1.11) (2023-10-03)


### Enhancements

* **Switch:** ensure that disabled also affects styling in active state ([47cfa1e](https://github.com/uzh-bf/design-system/commit/47cfa1e942d43c03ac39dba3809e1e7d3b5c336e))

### [2.1.10](https://github.com/uzh-bf/design-system/compare/v2.1.9...v2.1.10) (2023-10-02)


### Bug Fixes

* **Button:** re-introduce active style as long as tailwind pseudo-class does not work ([cfc7235](https://github.com/uzh-bf/design-system/commit/cfc723573bf530260e027554d9379d994393309e))

### [2.1.9](https://github.com/uzh-bf/design-system/compare/v2.1.8...v2.1.9) (2023-10-02)


### Enhancements

* add possibility to pass react nodes as tooltip content ([f195658](https://github.com/uzh-bf/design-system/commit/f195658e6b7629cbfc3653232ef984a425370fe3))

### [2.1.8](https://github.com/uzh-bf/design-system/compare/v2.1.7...v2.1.8) (2023-09-29)


### Other

* **forms/FormikSelectField:** remove unused onSelect method ([342e11e](https://github.com/uzh-bf/design-system/commit/342e11eb6a101bc7ab64a2fc6bf5e4aca3b14095))


### Enhancements

* **forms/FormikSelectField:** add contentPosition prop to formik select field ([79bff8f](https://github.com/uzh-bf/design-system/commit/79bff8f18b9ec4233f2789b3c295ddb3ee79d7ff))

### [2.1.7](https://github.com/uzh-bf/design-system/compare/v2.1.6...v2.1.7) (2023-09-25)


### Other

* **Table:** extend stories to show default sorting functionality ([3fb69b8](https://github.com/uzh-bf/design-system/commit/3fb69b82f006379bf31f07fbbce8e3e22f46f4c9))


### Enhancements

* **forms/FormikSelectField:** allow to define additional actions that should be executed on value change ([fbfe243](https://github.com/uzh-bf/design-system/commit/fbfe24318ae22ffa8c0736f22a5762654df059a6))

### [2.1.6](https://github.com/uzh-bf/design-system/compare/v2.1.5...v2.1.6) (2023-09-19)


### Bug Fixes

* **hooks/useArrowNavigation:** ensure that only keys with valid key listener action contain a prevent default action ([925b982](https://github.com/uzh-bf/design-system/commit/925b9829ab3090da49dbdfe832a31cd510e47f18))

### [2.1.5](https://github.com/uzh-bf/design-system/compare/v2.1.4...v2.1.5) (2023-09-17)


### Other

* **forms/NumberField:** log invalid inputs that were discarded ([fd91352](https://github.com/uzh-bf/design-system/commit/fd9135219fd40aeaffc6b0b9f71fa0b349bdecdd))

### [2.1.4](https://github.com/uzh-bf/design-system/compare/v2.1.3...v2.1.4) (2023-09-11)


### Bug Fixes

* **NumberField:** fix precision isNaN bug with typeof number ([33ae814](https://github.com/uzh-bf/design-system/commit/33ae814200daadbb31d155c186b8662276963c52))

### [2.1.3](https://github.com/uzh-bf/design-system/compare/v2.1.2...v2.1.3) (2023-09-11)


### Bug Fixes

* **FormikNumberField:** use typeof number instead of undefined and null ([9d473ef](https://github.com/uzh-bf/design-system/commit/9d473ef8b0abbb9763204d47c5c054f86894d86d))

### [2.1.2](https://github.com/uzh-bf/design-system/compare/v2.1.1...v2.1.2) (2023-09-11)


### Bug Fixes

* **NumberField:** add null check for precision ([880e4bb](https://github.com/uzh-bf/design-system/commit/880e4bb941d9285775ec2908ed282c4d1a7f4490))

### [2.1.1](https://github.com/uzh-bf/design-system/compare/v2.1.0...v2.1.1) (2023-09-07)


### Bug Fixes

* **Select:** add contentPosition to prevent scrolling issue ([1c8a830](https://github.com/uzh-bf/design-system/commit/1c8a83015e0926175cc8dd7c3521a3821359e36e))

## [2.1.0](https://github.com/uzh-bf/design-system/compare/v2.0.14...v2.1.0) (2023-08-31)


### Features

* introduce override styles for all affected components ([#68](https://github.com/uzh-bf/design-system/issues/68)) ([a4d5f93](https://github.com/uzh-bf/design-system/commit/a4d5f93138a2c91bbeb6713d6d6bb4efcb86f531))


### Bug Fixes

* **Button:** set cursor-pointer ([f2ba18f](https://github.com/uzh-bf/design-system/commit/f2ba18f211bdbf56e3658bc701ddc60f36f9c1a0))

### [2.0.14](https://github.com/uzh-bf/design-system/compare/v2.0.13...v2.0.14) (2023-08-30)


### Bug Fixes

* ***NumberField:** ensure that only considered props are accepted by components ([eff027c](https://github.com/uzh-bf/design-system/commit/eff027c324ca893f2c646bd05e997928c37a33aa))

### [2.0.13](https://github.com/uzh-bf/design-system/compare/v2.0.12...v2.0.13) (2023-08-24)


### Enhancements

* **Checkbox:** add partial state to checkboxes ([#67](https://github.com/uzh-bf/design-system/issues/67)) ([130b976](https://github.com/uzh-bf/design-system/commit/130b9760fd96ed8cd585d4089de8e5c60ba690a0))

### [2.0.12](https://github.com/uzh-bf/design-system/compare/v2.0.11...v2.0.12) (2023-08-16)


### Enhancements

* **DateChanger:** save changes on blur instead of button click ([#65](https://github.com/uzh-bf/design-system/issues/65)) ([b9f287e](https://github.com/uzh-bf/design-system/commit/b9f287e398ac7d98707dd8833c1684748ae403e6))
* **StepProgress:** make StepProgress generic by using a formatter function ([#66](https://github.com/uzh-bf/design-system/issues/66)) ([0822e26](https://github.com/uzh-bf/design-system/commit/0822e268a2e6ee6ecbbc3a398c4ac973956d9e1a))

### [2.0.11](https://github.com/uzh-bf/design-system/compare/v2.0.10...v2.0.11) (2023-08-14)


### Other

* **Select:** justify space between content and arrow on trigger ([3de4ea5](https://github.com/uzh-bf/design-system/commit/3de4ea593c9ab5a098f7e896518b74ad995867c0))

### [2.0.10](https://github.com/uzh-bf/design-system/compare/v2.0.9...v2.0.10) (2023-08-14)


### Enhancements

* add nested classNames to formik components passed on to base components ([#64](https://github.com/uzh-bf/design-system/issues/64)) ([af0ef7f](https://github.com/uzh-bf/design-system/commit/af0ef7fadbd1b0e0cbbf01e72fddd22a7716df2c))

### [2.0.9](https://github.com/uzh-bf/design-system/compare/v2.0.8...v2.0.9) (2023-08-14)


### Bug Fixes

* **Button:** ensure that root style always overrides default styling ([25f42fa](https://github.com/uzh-bf/design-system/commit/25f42fa39ed651c21845fc91efcbffb3e0cc9403))
* **Modal:** use overflow-y-auto instead of scroll ([8b81484](https://github.com/uzh-bf/design-system/commit/8b81484498edbaff137ca9ab70139fdaa023e31e))


### Refactors

* **NumberField:** remove validation regex definition from onChange function ([5b1c497](https://github.com/uzh-bf/design-system/commit/5b1c49799024843ae20517c176e5bc47b7bc8d97))

### [2.0.8](https://github.com/uzh-bf/design-system/compare/v2.0.7...v2.0.8) (2023-08-08)


### Other

* **Workflow:** simplify styling of tooltip symbol ([1333816](https://github.com/uzh-bf/design-system/commit/1333816e7ffe402d117a6a0bbd4b478a0bbf29b8))

### [2.0.7](https://github.com/uzh-bf/design-system/compare/v2.0.6...v2.0.7) (2023-08-03)


### Enhancements

* **Workflow:** add optional tooltip symbols to workflow component items ([#63](https://github.com/uzh-bf/design-system/issues/63)) ([c2dc398](https://github.com/uzh-bf/design-system/commit/c2dc398009682090b3b4ad42c5c4b8fc7652fba5))

### [2.0.6](https://github.com/uzh-bf/design-system/compare/v2.0.5...v2.0.6) (2023-07-31)


### Other

* **Formik*:** add tooltip styling attributes to all formik components ([3f93a20](https://github.com/uzh-bf/design-system/commit/3f93a20773c5d21fc4a9f87f0e0fbf261c70d086))

### [2.0.5](https://github.com/uzh-bf/design-system/compare/v2.0.4...v2.0.5) (2023-07-21)


### Other

* make peer deps less strict ([b0a0d48](https://github.com/uzh-bf/design-system/commit/b0a0d48e3e1e3e56b1cab906a6a312b1af18cc27))

### [2.0.4](https://github.com/uzh-bf/design-system/compare/v2.0.3...v2.0.4) (2023-07-18)


### Enhancements

* **StepProgress:** add status and highlighting to step progress elements ([#62](https://github.com/uzh-bf/design-system/issues/62)) ([8957b28](https://github.com/uzh-bf/design-system/commit/8957b28a865f9bdf8450183a3734cb3677b6711d))

### [2.0.3](https://github.com/uzh-bf/design-system/compare/v2.0.2...v2.0.3) (2023-07-18)


### Enhancements

* **Workflow:** add progress highlighting ([#61](https://github.com/uzh-bf/design-system/issues/61)) ([e6c7810](https://github.com/uzh-bf/design-system/commit/e6c7810fe5545de0c18f02d98dd6f62b6ee6d09a))

### [2.0.2](https://github.com/uzh-bf/design-system/compare/v2.0.1...v2.0.2) (2023-07-14)


### Enhancements

* **Workflow:** pass step index to onClick function for easier state changes ([7840451](https://github.com/uzh-bf/design-system/commit/7840451f3b4a80b2fc5694c1ee49a30f3401a7e1))

### [2.0.1](https://github.com/uzh-bf/design-system/compare/v2.0.0...v2.0.1) (2023-07-14)


### Enhancements

* **Workflow:** add possibility to disable elements and extend stories ([ed9a442](https://github.com/uzh-bf/design-system/commit/ed9a442d823c4e0d75e01576606d32e160244e20))
* **Workflow:** add prop for minimal vertical extension and slim appearance ([0bbee0d](https://github.com/uzh-bf/design-system/commit/0bbee0d895ab30acc7eb6a3e1c7dc0c72575f987))
* **Workflow:** add tooltips to workflow steps ([47cc261](https://github.com/uzh-bf/design-system/commit/47cc261f660214106cd99050c0e37564c9f13c00))

## [2.0.0](https://github.com/uzh-bf/design-system/compare/v1.9.5...v2.0.0) (2023-07-10)


### Refactors

* new theme approach ([#60](https://github.com/uzh-bf/design-system/issues/60)) ([422ac6c](https://github.com/uzh-bf/design-system/commit/422ac6c0edf6c8e9c8e34fae78124239daf34113))

### [1.9.5](https://github.com/uzh-bf/design-system/compare/v1.9.4...v1.9.5) (2023-07-07)


### Enhancements

* **Countdown:** add onUpdate ([4687ee5](https://github.com/uzh-bf/design-system/commit/4687ee54de6b600a7d237b489e46005358b194d2))

### [1.9.4](https://github.com/uzh-bf/design-system/compare/v1.9.3...v1.9.4) (2023-07-06)


### Enhancements

* **Dropdown:** extend styling possibilities and active states ([#59](https://github.com/uzh-bf/design-system/issues/59)) ([61dc02e](https://github.com/uzh-bf/design-system/commit/61dc02ed1fcda48e500a84595330a08d7ed33e3c))

### [1.9.3](https://github.com/uzh-bf/design-system/compare/v1.9.2...v1.9.3) (2023-07-06)


### Bug Fixes

* **Table:** ensure positive and negative numbers are sorted correctly ([83bc936](https://github.com/uzh-bf/design-system/commit/83bc936721620e5b0347bbe9a4070d4c9a806d26))

### [1.9.2](https://github.com/uzh-bf/design-system/compare/v1.9.1...v1.9.2) (2023-07-02)


### Bug Fixes

* **Button:** rewind tooltip wrapper changes to fix next-hydration error ([41ce240](https://github.com/uzh-bf/design-system/commit/41ce2409513ff231609c175b2e4ba07744a2b52c))

### [1.9.1](https://github.com/uzh-bf/design-system/compare/v1.9.0...v1.9.1) (2023-07-02)


### Enhancements

* **Button:** add optional tooltip on hover ([2b38d94](https://github.com/uzh-bf/design-system/commit/2b38d94234d795788a70983ff752dafaa955f2b6))

## [1.9.0](https://github.com/uzh-bf/design-system/compare/v1.8.4...v1.9.0) (2023-06-27)


### Features

* **Workflow:** introduce new workflow component ([#58](https://github.com/uzh-bf/design-system/issues/58)) ([54e6df7](https://github.com/uzh-bf/design-system/commit/54e6df7b8ee5077f771009d34e5556a963c6c9fb))

### [1.8.4](https://github.com/uzh-bf/design-system/compare/v1.8.3...v1.8.4) (2023-06-25)


### Enhancements

* **Table:** add default sort parameters ([611eaf6](https://github.com/uzh-bf/design-system/commit/611eaf619b88a53156efdbc50ea2cc975828b97d))

### [1.8.3](https://github.com/uzh-bf/design-system/compare/v1.8.2...v1.8.3) (2023-06-24)


### Bug Fixes

* **Button:** ensure that conditional styles are applied in correct order ([29fdb9d](https://github.com/uzh-bf/design-system/commit/29fdb9dd661baaa69cd1939e14df6269afce3e8f))

### [1.8.2](https://github.com/uzh-bf/design-system/compare/v1.8.1...v1.8.2) (2023-06-24)


### Enhancements

* **Button:** add conditional custom styling options for disabled and active states ([781b74d](https://github.com/uzh-bf/design-system/commit/781b74d1500b665a7836a68e61ec30e7c3be22b3))

### [1.8.1](https://github.com/uzh-bf/design-system/compare/v1.8.0...v1.8.1) (2023-06-24)


### Other

* lockfile maintenance ([08352ee](https://github.com/uzh-bf/design-system/commit/08352ee79dde42b7eea1848393169c34a62652e1))


### Enhancements

* **Table:** improve styling capabilities on row and column level, improve code clarity, allow customizing empty cell text ([a20b325](https://github.com/uzh-bf/design-system/commit/a20b32536705733620b54f89321443fcd35d040c))

## [1.8.0](https://github.com/uzh-bf/design-system/compare/v1.7.4...v1.8.0) (2023-06-16)


### Features

* **FormikColorPicker:** add formik color picker component ([#57](https://github.com/uzh-bf/design-system/issues/57)) ([33a2b8d](https://github.com/uzh-bf/design-system/commit/33a2b8dc87c9e6a78a86d2ba533397a0fb851c66))

### [1.7.4](https://github.com/uzh-bf/design-system/compare/v1.7.3...v1.7.4) (2023-06-15)


### Enhancements

* **ColorPicker:** add color picker component ([#56](https://github.com/uzh-bf/design-system/issues/56)) ([f7cd6d6](https://github.com/uzh-bf/design-system/commit/f7cd6d65073e7894362d5a0a32b06e1b8b3e125a))

### [1.7.3](https://github.com/uzh-bf/design-system/compare/v1.7.2...v1.7.3) (2023-06-09)


### Bug Fixes

* **Collapsible:** remove test styling and fix width issue ([ea653d5](https://github.com/uzh-bf/design-system/commit/ea653d5f927e56940bbc72dcdcb87b125ccec061))

### [1.7.2](https://github.com/uzh-bf/design-system/compare/v1.7.1...v1.7.2) (2023-06-09)


### Enhancements

* **Collapsible:** add optional primary and secondary buttons or custom components on trigger level ([4533f52](https://github.com/uzh-bf/design-system/commit/4533f529abe35a041c80d83c6e45ff68435c52f8))

### [1.7.1](https://github.com/uzh-bf/design-system/compare/v1.7.0...v1.7.1) (2023-05-24)


### Bug Fixes

* **FormikPinField:** add missing exports for formik pin field ([9608d3f](https://github.com/uzh-bf/design-system/commit/9608d3faeed63e2e7f4bcabb88f7091704b446f0))

## [1.7.0](https://github.com/uzh-bf/design-system/compare/v1.6.4...v1.7.0) (2023-05-24)


### Features

* **FormikPinField:** add formik pin field component ([#55](https://github.com/uzh-bf/design-system/issues/55)) ([f29ed56](https://github.com/uzh-bf/design-system/commit/f29ed56a0404f90ba4980d68482b85531350a10b))

### [1.6.4](https://github.com/uzh-bf/design-system/compare/v1.6.3...v1.6.4) (2023-05-20)


### Enhancements

* **forms/Formik*:** add small label display option through labelType prop ([588d01a](https://github.com/uzh-bf/design-system/commit/588d01a103a4fdd44821807d59be1714d309a832))
* **forms/FormikTextField:** implement possibility to add icons with optional onClick function ([e4c3791](https://github.com/uzh-bf/design-system/commit/e4c3791f4fbaaf3096dd2bfa0c131d537e0400a2))

### [1.6.3](https://github.com/uzh-bf/design-system/compare/v1.6.2...v1.6.3) (2023-05-09)


### Bug Fixes

* **Select:** remove dark styles that are always applied ([869fab5](https://github.com/uzh-bf/design-system/commit/869fab5c88b65570b9f131b6a08d51b7c5fc09ac))

### [1.6.2](https://github.com/uzh-bf/design-system/compare/v1.6.1...v1.6.2) (2023-05-04)


### Other

* remove darkMode class to use media-query based dark mode toggle ([598091b](https://github.com/uzh-bf/design-system/commit/598091bc03b84c0525b77a9e1f8c03e9ced5966a))


### Enhancements

* **UserNotification:** make message prop optional if children are provided ([0fad5cd](https://github.com/uzh-bf/design-system/commit/0fad5cd032edebe7640e92587448639cd90be888))

### [1.6.1](https://github.com/uzh-bf/design-system/compare/v1.6.0...v1.6.1) (2023-04-30)


### Bug Fixes

* ensure that hover styles are not applied on mobile devices ([#53](https://github.com/uzh-bf/design-system/issues/53)) ([be5e348](https://github.com/uzh-bf/design-system/commit/be5e3489da9bca3525742f3485f6f2850b14a177))


### Other

* **UserNotification:** restrict types to implemented options ([414c55a](https://github.com/uzh-bf/design-system/commit/414c55a87620d1ef33fc076931121ee31ffa2230))

## [1.6.0](https://github.com/uzh-bf/design-system/compare/v1.5.10...v1.6.0) (2023-04-01)


### Features

* **StepProgress:** add stepwise progress component ([#52](https://github.com/uzh-bf/design-system/issues/52)) ([f43f7c3](https://github.com/uzh-bf/design-system/commit/f43f7c30c161ef1dff3a233610abf044dd5f9085))


### Enhancements

* **UserNotification:** add new warning type and rename prop ([0bc9835](https://github.com/uzh-bf/design-system/commit/0bc98350351af3d6e5f2ee9f5ad9db0176985a74))

### [1.5.10](https://github.com/uzh-bf/design-system/compare/v1.5.9...v1.5.10) (2023-03-29)


### Enhancements

* **Progress:** add offset to start progress bar at specified value ([ef5482a](https://github.com/uzh-bf/design-system/commit/ef5482ae380426e0e5135b24121aaa6192060034))

### [1.5.9](https://github.com/uzh-bf/design-system/compare/v1.5.8...v1.5.9) (2023-03-26)


### Enhancements

* **Table:** refactor transformer and formatter args to object structure ([ec84eea](https://github.com/uzh-bf/design-system/commit/ec84eea685c4c5a7f079646e9def792c1f3d6c20))


### Other

* **Table:** resolve linter warning through formatter application refactoring ([f990980](https://github.com/uzh-bf/design-system/commit/f99098061697b8e04d43ff22a8e55a9cfa618d32))

### [1.5.8](https://github.com/uzh-bf/design-system/compare/v1.5.7...v1.5.8) (2023-03-26)


### Bug Fixes

* **Table:** fix export structure for table component ([5f94650](https://github.com/uzh-bf/design-system/commit/5f94650eadb0921775a08d3f6a3c06a46b5a61f3))

### [1.5.7](https://github.com/uzh-bf/design-system/compare/v1.5.6...v1.5.7) (2023-03-26)


### Other

* move react to peer deps ([88d86db](https://github.com/uzh-bf/design-system/commit/88d86dbe4a707ce99eccaacab6427d3d29e0bed9))
* update peer deps and typescript, add check and format:check commands ([fbb52ee](https://github.com/uzh-bf/design-system/commit/fbb52eeed866e32784aa8b4335291668f2e2c212))


### Enhancements

* **Table:** implement generic table row types ([#51](https://github.com/uzh-bf/design-system/issues/51)) ([d9f45bd](https://github.com/uzh-bf/design-system/commit/d9f45bdf1a1984764768890ef105aa34d3e6e980))

### [1.5.6](https://github.com/uzh-bf/design-system/compare/v1.5.5...v1.5.6) (2023-03-25)


### Bug Fixes

* **Table:** fix conditional statement with numbers ([1fe2e59](https://github.com/uzh-bf/design-system/commit/1fe2e5954bc0ed34797b6793f26c91a38e640db6))

### [1.5.5](https://github.com/uzh-bf/design-system/compare/v1.5.4...v1.5.5) (2023-03-25)


### Enhancements

* **Table:** add formatter to table component ([c380588](https://github.com/uzh-bf/design-system/commit/c3805883eb9adbbea8ced51b1f70dd241e1a6fe5))
* **Table:** rework data processing of the table component ([fb69dd4](https://github.com/uzh-bf/design-system/commit/fb69dd4233b479ebc6efcc35187987b7ed9130ce))

### [1.5.4](https://github.com/uzh-bf/design-system/compare/v1.5.2...v1.5.4) (2023-03-21)


### Bug Fixes

* **FormikSelectField:** provide whole data object to select component as prop ([#50](https://github.com/uzh-bf/design-system/issues/50)) ([cf98bad](https://github.com/uzh-bf/design-system/commit/cf98bad89ede2ae9a0538e97c9d2047ce8cf97c8))
* **Table:** fix types and docstring ([57fa0b0](https://github.com/uzh-bf/design-system/commit/57fa0b0659d9716b67befaa013860b60703fb0f2))


### Refactors

* change defaultProps definition to inline approach ([3d930eb](https://github.com/uzh-bf/design-system/commit/3d930eb5343ac4b592eefc84d2df86d8a4bf9746))


### Other

* **release:** 1.5.3 ([0df57b7](https://github.com/uzh-bf/design-system/commit/0df57b70e830a4de274105673a5ca04397fb9287))
* update LICENSE copyright holder and file name ([0e320ce](https://github.com/uzh-bf/design-system/commit/0e320ce54a00e1999decaf875d7e0f6d57658ea3))


### Enhancements

* **Button:** add button icon group component ([#49](https://github.com/uzh-bf/design-system/issues/49)) ([da703b9](https://github.com/uzh-bf/design-system/commit/da703b941a22ba60c6cd85dfce1b6e63f568d632))
* **Table:** expose resetting functionality to parent through ref ([4536cfe](https://github.com/uzh-bf/design-system/commit/4536cfe3ce481b171a3410ac828f07b2442ae8b4))

### [1.5.3](https://github.com/uzh-bf/design-system/compare/v1.5.2...v1.5.3) (2023-03-10)


### Bug Fixes

* **FormikSelectField:** provide whole data object to select component as prop ([#50](https://github.com/uzh-bf/design-system/issues/50)) ([cf98bad](https://github.com/uzh-bf/design-system/commit/cf98bad89ede2ae9a0538e97c9d2047ce8cf97c8))


### Refactors

* change defaultProps definition to inline approach ([3d930eb](https://github.com/uzh-bf/design-system/commit/3d930eb5343ac4b592eefc84d2df86d8a4bf9746))


### Enhancements

* **Button:** add button icon group component ([#49](https://github.com/uzh-bf/design-system/issues/49)) ([da703b9](https://github.com/uzh-bf/design-system/commit/da703b941a22ba60c6cd85dfce1b6e63f568d632))

### [1.5.2](https://github.com/uzh-bf/design-system/compare/v1.5.1...v1.5.2) (2023-02-25)


### Enhancements

* **NumberField:** add optional label to number field ([bc1f363](https://github.com/uzh-bf/design-system/commit/bc1f36353ef3e50be49d0d9eb24214e136bbf7bb))

### [1.5.1](https://github.com/uzh-bf/design-system/compare/v1.5.0...v1.5.1) (2023-02-25)


### Refactors

* **FormikNumberField:** use new nunber field for formik implementation ([4dae16d](https://github.com/uzh-bf/design-system/commit/4dae16df82c6568ba8543e3ae1268c783c57c6e5))


### Enhancements

* **Formik*:** ensure that the validation and onBlur logic works on all formik fields ([#48](https://github.com/uzh-bf/design-system/issues/48)) ([fb6a728](https://github.com/uzh-bf/design-system/commit/fb6a7284bcc779181222f74ea370a536420ea376))

## [1.5.0](https://github.com/uzh-bf/design-system/compare/v1.4.4...v1.5.0) (2023-02-25)


### Features

* **NumberField:** add number field ([#47](https://github.com/uzh-bf/design-system/issues/47)) ([7379f22](https://github.com/uzh-bf/design-system/commit/7379f222f15ab936b859d64f9b10e58968b5bd4e))

### [1.4.4](https://github.com/uzh-bf/design-system/compare/v1.4.3...v1.4.4) (2023-02-24)


### Other

* **Modal:** add children className prop ([c34197f](https://github.com/uzh-bf/design-system/commit/c34197f56082e2e3c12fc340201ac4edcbfac7db))
* **Modal:** add className props for onPrev and onNext buttons ([915540b](https://github.com/uzh-bf/design-system/commit/915540b1433011d41fee8a13c8685bc263819a3e))

### [1.4.3](https://github.com/uzh-bf/design-system/compare/v1.4.2...v1.4.3) (2023-02-23)


### Enhancements

* **Select:** add basic prop for simple trigger ([780b3a8](https://github.com/uzh-bf/design-system/commit/780b3a8b4d1f0b6bf9113d35f6c8ef7e075a643c))

### [1.4.2](https://github.com/uzh-bf/design-system/compare/v1.4.1...v1.4.2) (2023-02-18)


### Bug Fixes

* **Select:** asPortal ([c1e4ce9](https://github.com/uzh-bf/design-system/commit/c1e4ce9869b15d0bb3ac600ec16e1c0325756b73))

### [1.4.1](https://github.com/uzh-bf/design-system/compare/v1.4.0...v1.4.1) (2023-02-18)


### Enhancements

* **Modal:** allow to decide on Portal usage ([346138f](https://github.com/uzh-bf/design-system/commit/346138fdd03ca0e788b0a0818c3a3f562c581a33))

## [1.4.0](https://github.com/uzh-bf/design-system/compare/v1.3.0...v1.4.0) (2023-02-18)


### Features

* **FormikDateChanger:** add formik date changer component ([#46](https://github.com/uzh-bf/design-system/issues/46)) ([e5fd345](https://github.com/uzh-bf/design-system/commit/e5fd345b83b5f557d89ee9955d7e41fa8b77ada5))


### Bug Fixes

* **DateChanger:** add missing exports for date changer ([197a65a](https://github.com/uzh-bf/design-system/commit/197a65a597672c85c2bec732537cb14d785f0086))


### Enhancements

* **DateChanger:** add possibility to disable component ([2e4453d](https://github.com/uzh-bf/design-system/commit/2e4453d7a1aac06c504f72c402b6732149a253d2))
* **DateChanger:** add tooltip prop to date changer component ([3ceda49](https://github.com/uzh-bf/design-system/commit/3ceda491afbf9fd173d4441adc729163f6f8f5e5))

## [1.3.0](https://github.com/uzh-bf/design-system/compare/v1.2.4...v1.3.0) (2023-02-18)


### Features

* **DateChanger:** add date changer component ([#45](https://github.com/uzh-bf/design-system/issues/45)) ([22ee820](https://github.com/uzh-bf/design-system/commit/22ee8204a65fe75c504c31f698e9beeb49bafb29))


### Other

* **TextField:** add docstring to text field ([ff13511](https://github.com/uzh-bf/design-system/commit/ff13511bb4f82105c849981b54154f0a88b8ac66))

### [1.2.4](https://github.com/uzh-bf/design-system/compare/v1.2.3...v1.2.4) (2023-02-18)


### Enhancements

* **Modal:** add z-index to overlay and content ([66820e9](https://github.com/uzh-bf/design-system/commit/66820e9849bd84ed5009a9bcfc811267f7060d9d))


### Other

* remove kollektiv font and integrate with source sans ([d8d75f1](https://github.com/uzh-bf/design-system/commit/d8d75f17daf4c8a50ab95bf9f2f909b403cec0b7))
* too high z-index from select component ([1c3117c](https://github.com/uzh-bf/design-system/commit/1c3117c22453212c706ec4f34daf62e95ac0509e))

### [1.2.3](https://github.com/uzh-bf/design-system/compare/v1.2.2...v1.2.3) (2023-02-16)


### Enhancements

* **FormikSwitchField:** add standardLabel option with tooltip and required symbols ([c73c25d](https://github.com/uzh-bf/design-system/commit/c73c25df8e6e555e9aac87a217de653476694863))

### [1.2.2](https://github.com/uzh-bf/design-system/compare/v1.2.1...v1.2.2) (2023-02-15)


### Bug Fixes

* **Tooltip:** make the tooltip not reachable with tab ([7ab94ab](https://github.com/uzh-bf/design-system/commit/7ab94ab060eb83f8242a35052caed02fde60ac72))

### [1.2.1](https://github.com/uzh-bf/design-system/compare/v1.2.0...v1.2.1) (2023-02-09)


### Enhancements

* **Navigation:** add style props to allow common CSS styling ([#44](https://github.com/uzh-bf/design-system/issues/44)) ([0d2eaae](https://github.com/uzh-bf/design-system/commit/0d2eaaea71d7a17d040b8d20b802506581d576a0))

## [1.2.0](https://github.com/uzh-bf/design-system/compare/v1.1.1...v1.2.0) (2023-02-08)


### Features

* **FormikDateField:** add formik date field component ([#43](https://github.com/uzh-bf/design-system/issues/43)) ([e5c9387](https://github.com/uzh-bf/design-system/commit/e5c93874d484ef9013e24ad3dc4d9cf6410797fa))

### [1.1.1](https://github.com/uzh-bf/design-system/compare/v1.1.0...v1.1.1) (2023-02-07)


### Other

* **FormikSwitchField:** add FormikSwitchField to index.ts ([#42](https://github.com/uzh-bf/design-system/issues/42)) ([157bf46](https://github.com/uzh-bf/design-system/commit/157bf468c67763acb07b15e0ff72187fed5915fa))

## [1.1.0](https://github.com/uzh-bf/design-system/compare/v1.0.24...v1.1.0) (2023-02-07)


### Features

* add formik switch field ([877b9b4](https://github.com/uzh-bf/design-system/commit/877b9b42df905d1236ee0a61e8b7d53145c91272))


### Refactors

* reuse existing switch component ([38d0b81](https://github.com/uzh-bf/design-system/commit/38d0b81dba66165648ec390f074ea86ed0798d11))


### Other

* remove not needed attributes ([09bea92](https://github.com/uzh-bf/design-system/commit/09bea926cea92d9b03dd8b9ac65f1d35a7d078c2))

### [1.0.24](https://github.com/uzh-bf/design-system/compare/v1.0.23...v1.0.24) (2023-02-03)


### Bug Fixes

* **Select:** solve automatic highlighting for select component ([#40](https://github.com/uzh-bf/design-system/issues/40)) ([1d09597](https://github.com/uzh-bf/design-system/commit/1d09597c4cf4772aa1b0c3e1c2e394b77b3a6b00))

### [1.0.23](https://github.com/uzh-bf/design-system/compare/v1.0.22...v1.0.23) (2023-02-03)


### Enhancements

* **Button:** allow to create button without children ([920adb6](https://github.com/uzh-bf/design-system/commit/920adb6b9ad0f13a893a5806b6604d9f70b23da4))

### [1.0.22](https://github.com/uzh-bf/design-system/compare/v0.1.20...v1.0.22) (2023-01-30)


### Features

* **TextField:** add text field component ([#39](https://github.com/uzh-bf/design-system/issues/39)) ([25e2d37](https://github.com/uzh-bf/design-system/commit/25e2d37166273a7d89af9ffbb5b72da230fd6fba))


### Other

* **TextField:** refactor styling to resolve tailwind issue ([491bf50](https://github.com/uzh-bf/design-system/commit/491bf50f61d5abb0bdaadc5a2f38425f61850643))

### [0.1.20](https://github.com/uzh-bf/design-system/compare/v0.1.19...v0.1.20) (2023-01-23)


### Features

* **useArrowNavigation:** add hook for arrow key navigation handling ([#38](https://github.com/uzh-bf/design-system/issues/38)) ([9ce17b8](https://github.com/uzh-bf/design-system/commit/9ce17b8eadbfd09d80b612e4944fc8919ca4fe36))

### [0.1.19](https://github.com/uzh-bf/design-system/compare/v0.1.18...v0.1.19) (2023-01-17)


### Bug Fixes

* **NotificationBadgeWrapper:** Fix typo in prop naming ([5d992f0](https://github.com/uzh-bf/design-system/commit/5d992f05497d2ac80df19db3ef17220b6158defb))

### [0.1.18](https://github.com/uzh-bf/design-system/compare/v0.1.17...v0.1.18) (2023-01-17)


### Bug Fixes

* **NotificationBadgeWrapper:** hide badge on default with undefined props ([95d87be](https://github.com/uzh-bf/design-system/commit/95d87be3c11217cbcbe6a1e76650e41971da6dcf))

### [0.1.17](https://github.com/uzh-bf/design-system/compare/v0.1.16...v0.1.17) (2023-01-09)


### Enhancements

* **Toast:** add option to create dismissible toast ([4bf9867](https://github.com/uzh-bf/design-system/commit/4bf9867cddd8a0b831e23578d6dac0853ecf3736))

### [0.1.16](https://github.com/uzh-bf/design-system/compare/v0.1.15...v0.1.16) (2023-01-05)


### Enhancements

* **Toast:** add toast styles for success, error and warning ([acfe4f1](https://github.com/uzh-bf/design-system/commit/acfe4f1019518432d5c664d342ad61b13b38f72c))

### [0.1.15](https://github.com/uzh-bf/design-system/compare/v0.1.14...v0.1.15) (2023-01-05)


### Features

* **Toast:** add toast component ([#36](https://github.com/uzh-bf/design-system/issues/36)) ([e5b8c9f](https://github.com/uzh-bf/design-system/commit/e5b8c9f4daddd70549a367311eb6fe986f45d99a))

### [0.1.14](https://github.com/uzh-bf/design-system/compare/v0.1.13...v0.1.14) (2022-12-29)


### Enhancements

* **Formik*:** add possibility to hide error message below formik fields ([5706e62](https://github.com/uzh-bf/design-system/commit/5706e6268aa0f2fa0e656ece2dc767380a43e223))
* **Formik*Field:** add disabled attributes for controlled disabled behavior of formik fields ([0835f9e](https://github.com/uzh-bf/design-system/commit/0835f9e9096b2312a2497b90bf3226e1149e04ce))


### Other

* **Formik*Field:** reset formik field content on submission in stories for easier testing ([c0659c1](https://github.com/uzh-bf/design-system/commit/c0659c191d833dff30a7b9833530b0a29aa768ba))
* **Label:** fix styling of required symbol on label and formik fields ([975a15d](https://github.com/uzh-bf/design-system/commit/975a15deca259d6cb6f4629ac8bebb11b850c996))

### [0.1.13](https://github.com/uzh-bf/design-system/compare/v0.1.12...v0.1.13) (2022-12-29)


### Other

* **UserNotification:** make notificationType prop actually optional as described ([699712d](https://github.com/uzh-bf/design-system/commit/699712de58125bd9f92d8ae8584e63146ea9e460))
* **UserNotification:** rework styling of component and remove unnecessary paddings ([4704109](https://github.com/uzh-bf/design-system/commit/4704109f7530aa887574fa80c8070e4a4c7edb3d))

### [0.1.12](https://github.com/uzh-bf/design-system/compare/v0.1.11...v0.1.12) (2022-12-28)


### Bug Fixes

* relax peer dependencies ([936bf47](https://github.com/uzh-bf/design-system/commit/936bf47237ef1422d0e32013f82d90d07d4c2d49))

### [0.1.11](https://github.com/uzh-bf/design-system/compare/v0.1.10...v0.1.11) (2022-12-23)


### Other

* **FormikNumberField:** add missing export from index file ([0f26c5f](https://github.com/uzh-bf/design-system/commit/0f26c5f81e58aa7c121f125f5f2ff5918854d4b0))

### [0.1.10](https://github.com/uzh-bf/design-system/compare/v0.1.9...v0.1.10) (2022-12-23)


### Features

* **FormikNumberField:** add formik number field component ([#35](https://github.com/uzh-bf/design-system/issues/35)) ([1862ff9](https://github.com/uzh-bf/design-system/commit/1862ff9e1aac8ea9b1b276fe7eeecccecabf9e1c))

### [0.1.9](https://github.com/uzh-bf/design-system/compare/v0.1.8...v0.1.9) (2022-12-23)


### Other

* add ids, data-cys and defaultProps ([#34](https://github.com/uzh-bf/design-system/issues/34)) ([5e0b46f](https://github.com/uzh-bf/design-system/commit/5e0b46f16ff224286c5d904ae364658a8771647c))

### [0.1.8](https://github.com/uzh-bf/design-system/compare/v0.1.7...v0.1.8) (2022-12-22)


### Bug Fixes

* **FormikSelectField:** ensure that placeholder logic is working ([d8e3ad8](https://github.com/uzh-bf/design-system/commit/d8e3ad8bb18a8c19d97f8dca3a7e9ff53202ba00))


### Enhancements

* **Select:** add defaultValue prop to select component ([36cbb92](https://github.com/uzh-bf/design-system/commit/36cbb92a46b886b1d73fb0d71671d3fe1e5abd41))
* **Tabs:** add possibility to disable tab triggers ([85e8655](https://github.com/uzh-bf/design-system/commit/85e8655201104e1be988bb42389f613e9003b19b))

### [0.1.7](https://github.com/uzh-bf/design-system/compare/v0.1.6...v0.1.7) (2022-12-19)


### Enhancements

* add tailwindcss preflight.css to dist ([ad98864](https://github.com/uzh-bf/design-system/commit/ad98864e939b5bff03eedf013145f4b145633b57))

### [0.1.6](https://github.com/uzh-bf/design-system/compare/v0.1.5...v0.1.6) (2022-12-19)


### Other

* **FormikText*:** add additional className to potentially override width full style ([03a3f2d](https://github.com/uzh-bf/design-system/commit/03a3f2d66662b8443c59ada0624453c4223bad17))

### [0.1.5](https://github.com/uzh-bf/design-system/compare/v0.1.4...v0.1.5) (2022-12-17)


### Other

* add more border styles to theme ([37940b9](https://github.com/uzh-bf/design-system/commit/37940b9b6b717607e85c29511efec1f3e4bab17e))

### [0.1.4](https://github.com/uzh-bf/design-system/compare/v0.1.3...v0.1.4) (2022-12-17)


### Other

* add additional background theme prop ([b3ec9c0](https://github.com/uzh-bf/design-system/commit/b3ec9c07faf1d8033b04f69dcb5756e213c78990))

### [0.1.3](https://github.com/uzh-bf/design-system/compare/v0.1.2...v0.1.3) (2022-12-09)


### Other

* update all tsdoc to conform with hyphen ([0420d63](https://github.com/uzh-bf/design-system/commit/0420d638ed62d3a99263e4648b9952260f0f4915))

### [0.1.2](https://github.com/uzh-bf/design-system/compare/v0.1.1...v0.1.2) (2022-12-09)


### Features

* **Tag:** add basic Tag component ([a8943af](https://github.com/uzh-bf/design-system/commit/a8943afbd66e820349054099fb61ee94fd289745))


### Other

* add build folder to gitignore ([3669922](https://github.com/uzh-bf/design-system/commit/366992244a58f4d1d8a91fb4e216ec7260c30c70))
* add deploy command for ladle build ([97808f9](https://github.com/uzh-bf/design-system/commit/97808f93a6d35c1cbf4472a48fea1d51ca2e83ff))


### Dependencies

* upgrade packages ([80451ec](https://github.com/uzh-bf/design-system/commit/80451ec0e33ee9603278b0d01db1a96a6fa42538))

### [0.1.1](https://github.com/uzh-bf/design-system/compare/v0.1.0...v0.1.1) (2022-12-05)


### Bug Fixes

* **Switch:** make label optional on switch component ([a50c414](https://github.com/uzh-bf/design-system/commit/a50c414d7db97442d90b60db9fd400c0a7e7721f))
* **Tooltip:** fix tooltip opacity for better readbility ([9a236e0](https://github.com/uzh-bf/design-system/commit/9a236e006eb000e4a055d2f9a032eb4a7d2d8347))

## [0.1.0](https://github.com/uzh-bf/design-system/compare/v0.0.99...v0.1.0) (2022-12-05)


### ⚠ BREAKING CHANGES

* className is now an object for all components

* wip(Label): add className object structure to label component

* wip(Button): add className object structure to button component

* wip(Checkbox): add className object structure to checkbox component

* wip(Countdown): add className object structure to countdown component

* wip(Header): add className object structure to header component

* wip(Navigation): add className object structure to navigation component

* wip(NotificationBadgeWrapper): add className object structure to notification badge component

* wip(Progress): add className object structure to progress component

* wip(Prose): add className object structure to prose component

* wip(Slider): add className object structure to slider component

* wip(Switch): add className object structure to switch component

* wip(Tabs): add className object structure to tab component

* wip(Tooltip): add className object structure to tooltip component

* chore(Label): correct className attributes of Tooltip

* wip(UserNotification): add className object structure to user notification component

* chore: fix warnings

* chore: fix warnings

* docs(forms): add documentation for all forms components

* enhance: add documentation to all design-system components

* fix(Label): fix tooltip changes

* chore(Navigation): add documentation for updated props

### Other

* **deps:** bump decode-uri-component from 0.2.0 to 0.2.2 ([#31](https://github.com/uzh-bf/design-system/issues/31)) ([7651d82](https://github.com/uzh-bf/design-system/commit/7651d8253ae51752773c67cb1218e01b2da77974))
* **deps:** bump loader-utils from 3.2.0 to 3.2.1 ([#28](https://github.com/uzh-bf/design-system/issues/28)) ([931a6cd](https://github.com/uzh-bf/design-system/commit/931a6cdb0c931cf44c1f32818a8f5a1e1766a2fa))


### Refactors

* adapt className structure for all components to object-based approach ([#32](https://github.com/uzh-bf/design-system/issues/32)) ([3706469](https://github.com/uzh-bf/design-system/commit/370646968ea76d946a3d109f541315227df66e1a))

### [0.0.99](https://github.com/uzh-bf/design-system/compare/v0.0.98...v0.0.99) (2022-12-05)


### Enhancements

* **Navigation:** add IconItem and allow triggers to only have an icon ([4e7ee28](https://github.com/uzh-bf/design-system/commit/4e7ee28175d8d61d2682513dc4309ee9eb93dcb2))

### [0.0.98](https://github.com/uzh-bf/design-system/compare/v0.0.97...v0.0.98) (2022-12-05)


### Enhancements

* **Navigation:** add disabled attributes and styling to ButtonItem and TriggerItem ([9dd44e2](https://github.com/uzh-bf/design-system/commit/9dd44e249feca2b34dbe3c3c555273484f522377))

### [0.0.97](https://github.com/uzh-bf/design-system/compare/v0.0.96...v0.0.97) (2022-12-05)


### Bug Fixes

* **FormikSelectField:** fix onChange logic of select component on formik field ([6fd3433](https://github.com/uzh-bf/design-system/commit/6fd3433feab2d4dee086334a17337ea0f911433b))


### Refactors

* **Navigation:** simplify and extend Navigation component with new approach ([#33](https://github.com/uzh-bf/design-system/issues/33)) ([efd8fce](https://github.com/uzh-bf/design-system/commit/efd8fce3a07d07a28d9f297236d98bea4aaa59a4))

### [0.0.96](https://github.com/uzh-bf/design-system/compare/v0.0.95...v0.0.96) (2022-12-03)


### Bug Fixes

* **Select:** add z-index on correct content element ([77fe27c](https://github.com/uzh-bf/design-system/commit/77fe27ca37d9ac5f97cef902a2dcc37e96a36e62))

### [0.0.95](https://github.com/uzh-bf/design-system/compare/v0.0.94...v0.0.95) (2022-12-03)


### Enhancements

* **Select:** fix and enhance select component with additional logic ([#30](https://github.com/uzh-bf/design-system/issues/30)) ([d97af85](https://github.com/uzh-bf/design-system/commit/d97af85ea6bbd815040962b6549a115b95553694))

### [0.0.94](https://github.com/uzh-bf/design-system/compare/v0.0.93...v0.0.94) (2022-11-29)


### Enhancements

* **Progress:** improved display of bars with offset ([5202b37](https://github.com/uzh-bf/design-system/commit/5202b37fae028ea53cc880341603fcbee5d7b356))
* **Progress:** use chevrons for navigation ([dddf870](https://github.com/uzh-bf/design-system/commit/dddf870c1af05ec6dd22372f51d1a53788adc7cc))

### [0.0.93](https://github.com/uzh-bf/design-system/compare/v0.0.92...v0.0.93) (2022-11-29)


### Enhancements

* **Progress:** always hide when offset is enabled, clearer distinction of active progress item ([748513e](https://github.com/uzh-bf/design-system/commit/748513e35966e7fe2ce9ea920b9f2e2cbf6c8fd6))

### [0.0.92](https://github.com/uzh-bf/design-system/compare/v0.0.91...v0.0.92) (2022-11-28)


### Enhancements

* **FromikTextareaField:** add max length attribute and label ([605a261](https://github.com/uzh-bf/design-system/commit/605a261eeab515b0d08073d0492d87716fce33f7))

### [0.0.91](https://github.com/uzh-bf/design-system/compare/v0.0.90...v0.0.91) (2022-11-28)


### Bug Fixes

* **Collapsible:** add missing export of function ([267e97f](https://github.com/uzh-bf/design-system/commit/267e97f7a70dba8d387da2b7b4bbd7db95031331))
* **Collapsible:** update collapsible stories with correct children props ([56c7705](https://github.com/uzh-bf/design-system/commit/56c77055c4c530c11267752a141f12f5b5686b25))

### [0.0.90](https://github.com/uzh-bf/design-system/compare/v0.0.89...v0.0.90) (2022-11-28)

### [0.0.89](https://github.com/uzh-bf/design-system/compare/v0.0.88...v0.0.89) (2022-11-28)


### Features

* **Collapsible:** add collapsible component ([fcdf3e7](https://github.com/uzh-bf/design-system/commit/fcdf3e79618908a9f11fd6f390ae4c030947e920))


### Other

* Add CodeQL workflow for GitHub code scanning ([#27](https://github.com/uzh-bf/design-system/issues/27)) ([414fa46](https://github.com/uzh-bf/design-system/commit/414fa46b9ecdf45ae02b11eb06b0f8689bf21a38))

### [0.0.88](https://github.com/uzh-bf/design-system/compare/v0.0.87...v0.0.88) (2022-11-22)


### Other

* **Button:** add basic button version without styling ([54359e4](https://github.com/uzh-bf/design-system/commit/54359e4f08d5819340430a3547ac144cfe8611ee))
* fix build by removing old fonts from build step ([6e23ab9](https://github.com/uzh-bf/design-system/commit/6e23ab97270a2dd06391c1d4ea14980e25d562d5))
* remove font-thesans from all components ([d1f3b57](https://github.com/uzh-bf/design-system/commit/d1f3b57d81452d44801f8f841e199af68c72179b))

### [0.0.87](https://github.com/uzh-bf/design-system/compare/v0.0.86...v0.0.87) (2022-11-21)


### Other

* **Dropdown:** breaking change: add styling with object structure to dropdown component ([7a94fb3](https://github.com/uzh-bf/design-system/commit/7a94fb3a4607716dce768af812b40ba964944e95))

### [0.0.86](https://github.com/uzh-bf/design-system/compare/v0.0.85...v0.0.86) (2022-11-21)


### Enhancements

* **Table:** pass the entire row of data to the transformer ([a3a8134](https://github.com/uzh-bf/design-system/commit/a3a8134052f94c1b819b9af78d92845c17274a53))

### [0.0.85](https://github.com/uzh-bf/design-system/compare/v0.0.84...v0.0.85) (2022-11-20)


### Bug Fixes

* **Table:** remove fixed top padding ([a54b12e](https://github.com/uzh-bf/design-system/commit/a54b12e135d47c16aa19ea2ea267ff53cab809e7))

### [0.0.84](https://github.com/uzh-bf/design-system/compare/v0.0.83...v0.0.84) (2022-11-20)


### Enhancements

* **Table:** improve table logic with useMemo, add transformer and make sortable optional, improve styling with nowrap and left pad for th ([8ac6799](https://github.com/uzh-bf/design-system/commit/8ac6799fedd1a42efea2583eedc58aea0651b9a8))

### [0.0.83](https://github.com/uzh-bf/design-system/compare/v0.0.82...v0.0.83) (2022-11-20)


### Bug Fixes

* **Tabs:** ensure that Tabs is exported as a named export ([797e903](https://github.com/uzh-bf/design-system/commit/797e903c006349ebf01c899907d74e99d8020979))

### [0.0.82](https://github.com/uzh-bf/design-system/compare/v0.0.81...v0.0.82) (2022-11-20)


### Features

* **Tabs:** add new Tabs component from klicker-uzh ([d53228c](https://github.com/uzh-bf/design-system/commit/d53228c36ab7b05133eff613a0868ae300cadd11))

### [0.0.81](https://github.com/uzh-bf/design-system/compare/v0.0.80...v0.0.81) (2022-11-16)


### Bug Fixes

* **Select:** fix wrong viewport placement in case of scrolling on surrounding element ([d3a6131](https://github.com/uzh-bf/design-system/commit/d3a61310a1c22db1b774da6ed90ad03192d8b3a7))

### [0.0.80](https://github.com/uzh-bf/design-system/compare/v0.0.79...v0.0.80) (2022-11-15)


### Enhancements

* **Select:** add possibility to add short labels to select component to be displayed on trigger ([5fd6858](https://github.com/uzh-bf/design-system/commit/5fd6858f21bcce7e5045698957878bd57d2adb12))


### Other

* **Select:** update select stories to be consistent with new prop requirements ([72b7c81](https://github.com/uzh-bf/design-system/commit/72b7c8101fc7926099bac27b47bd5331079730d9))

### [0.0.79](https://github.com/uzh-bf/design-system/compare/v0.0.78...v0.0.79) (2022-11-11)


### Bug Fixes

* **Select:** fix type issue with missing value for select item ([3af8ee6](https://github.com/uzh-bf/design-system/commit/3af8ee697155fe0cbdc58fa69c7d48b48e7711a7))

### [0.0.78](https://github.com/uzh-bf/design-system/compare/v0.0.77...v0.0.78) (2022-11-11)


### Bug Fixes

* **Select:** fix type issues in forward ref ([b2e378d](https://github.com/uzh-bf/design-system/commit/b2e378dc1b7a2cd4fc7effae12fa165e71fa4705))

### [0.0.77](https://github.com/uzh-bf/design-system/compare/v0.0.76...v0.0.77) (2022-11-11)


### Features

* **FormikSelectField:** add initial select input for formik ([b4b579f](https://github.com/uzh-bf/design-system/commit/b4b579f5fc61a67a9f3d498a314fc4dfc5c46b67))
* **Progress:** add display offset to improve layout on small screens ([8fea412](https://github.com/uzh-bf/design-system/commit/8fea4122dc8c7a6eee5723b177e0c860a1b1ad5e))


### Dependencies

* upgrade everything ([435bc0f](https://github.com/uzh-bf/design-system/commit/435bc0fa6694bad82821c17413becf6af9420f93))


### Enhancements

* add source sans pro to tailwind constants ([5f0ad49](https://github.com/uzh-bf/design-system/commit/5f0ad495cadb3a46baf839d16d23f7c019793f14))

### [0.0.76](https://github.com/uzh-bf/design-system/compare/v0.0.75...v0.0.76) (2022-11-08)


### Enhancements

* **Table:** update table component with minor modifications ([72c5d50](https://github.com/uzh-bf/design-system/commit/72c5d50c358c5afbb5e51d5d7acb5b0228d12e91))


### Other

* **Table:** readd React as an import ([7aa50d9](https://github.com/uzh-bf/design-system/commit/7aa50d96274dbb60ee2dad73ab7b09190574d7c2))

### [0.0.75](https://github.com/uzh-bf/design-system/compare/v0.0.74...v0.0.75) (2022-11-07)


### Bug Fixes

* **Dropdown:** add disable attribute also for custom trigger ([b00ad36](https://github.com/uzh-bf/design-system/commit/b00ad369d9a068aa3f15b27e3aea208e0deb8a3a))

### [0.0.74](https://github.com/uzh-bf/design-system/compare/v0.0.73...v0.0.74) (2022-11-07)


### Other

* **Dropdown:** add possibility to disable dropdown ([4111417](https://github.com/uzh-bf/design-system/commit/411141711d64942679acc905204a68f0a714ccc2))

### [0.0.73](https://github.com/uzh-bf/design-system/compare/v0.0.72...v0.0.73) (2022-11-06)


### Enhancements

* **Button:** add loading state with indicator ([f58f6f4](https://github.com/uzh-bf/design-system/commit/f58f6f487cc7b2d9b647fd4b2fa1d53bd1c4f475))

### [0.0.72](https://github.com/uzh-bf/design-system/compare/v0.0.71...v0.0.72) (2022-11-04)


### Enhancements

* **Select:** add root style to select component ([d0edb8c](https://github.com/uzh-bf/design-system/commit/d0edb8cecb770acbe6fa70f496796f94f4faefcf))

### [0.0.71](https://github.com/uzh-bf/design-system/compare/v0.0.70...v0.0.71) (2022-11-04)


### Enhancements

* **FormikText*Field:** allow overriding any props with a ...props spread ([89fb34f](https://github.com/uzh-bf/design-system/commit/89fb34ff078d8c41b7e317af2d48743170cf2b69))

### [0.0.70](https://github.com/uzh-bf/design-system/compare/v0.0.69...v0.0.70) (2022-11-02)


### Refactors

* **Select:** change className property to object in for more flexibility ([66af701](https://github.com/uzh-bf/design-system/commit/66af701de714bbbda7e9e9d5a8760a4bf8466a74))

### [0.0.69](https://github.com/uzh-bf/design-system/compare/v0.0.68...v0.0.69) (2022-11-01)


### Enhancements

* use font-thesans-plain and font-thesans-bold for next 13 compat ([21b6d6f](https://github.com/uzh-bf/design-system/commit/21b6d6f7bc6ddf8dec30cdd5abf5a9b7204642ba))

### [0.0.68](https://github.com/uzh-bf/design-system/compare/v0.0.67...v0.0.68) (2022-11-01)


### Enhancements

* add next13 compatible font classes with css variable ([40335bb](https://github.com/uzh-bf/design-system/commit/40335bb3f620d39e782bd22d1005d59919f60f73))

### [0.0.67](https://github.com/uzh-bf/design-system/compare/v0.0.66...v0.0.67) (2022-11-01)


### Enhancements

* **FormikText*Field:** add placeholder attribute ([da1d908](https://github.com/uzh-bf/design-system/commit/da1d908256367e193f10fbb56a2384837bbb7588))

### [0.0.66](https://github.com/uzh-bf/design-system/compare/v0.0.65...v0.0.66) (2022-10-31)


### Features

* **FormikTextareaField:** add new field for textareas ([13d2cb1](https://github.com/uzh-bf/design-system/commit/13d2cb12370093740c1d1f0afac6928d2cffc2e6))


### Enhancements

* **FormikText*Field:** add id to label and inputs ([048df9a](https://github.com/uzh-bf/design-system/commit/048df9a375ce8c02a35afa669d6d34a842b6dae7))

### [0.0.65](https://github.com/uzh-bf/design-system/compare/v0.0.64...v0.0.65) (2022-10-31)


### Other

* add README ([653ec63](https://github.com/uzh-bf/design-system/commit/653ec639308e33126c8971ba1eab1b84f468fc4e))


### Enhancements

* **FormikTextField:** add optional required attribute for label styling ([49e5611](https://github.com/uzh-bf/design-system/commit/49e5611457ca6f4c78cbcc6c36d0acb92affaea0))

### [0.0.64](https://github.com/uzh-bf/design-system/compare/v0.0.63...v0.0.64) (2022-10-31)


### Features

* **Countdown:** add isStatic version that does not play ([3f205ba](https://github.com/uzh-bf/design-system/commit/3f205bab6ffe830e71b320761678eddc8d462415))

### [0.0.63](https://github.com/uzh-bf/design-system/compare/v0.0.62...v0.0.63) (2022-10-29)

### [0.0.62](https://github.com/uzh-bf/design-system/compare/v0.0.61...v0.0.62) (2022-10-29)


### Enhancements

* **Progress:** allow nonLinear progress ([ab425f5](https://github.com/uzh-bf/design-system/commit/ab425f533bdbcc439ddd7704be8798cc17816d13))

### [0.0.61](https://github.com/uzh-bf/design-system/compare/v0.0.60...v0.0.61) (2022-10-18)


### Bug Fixes

* **Tooltip:** prevent default on clicking tooltip in order to avoid submit triggering ([4076373](https://github.com/uzh-bf/design-system/commit/40763738b592803721b2b171ffff8a3837713a58))

### [0.0.60](https://github.com/uzh-bf/design-system/compare/v0.0.59...v0.0.60) (2022-10-17)


### Other

* **Select:** fix positioning issues of viewport of select component ([4d4eb22](https://github.com/uzh-bf/design-system/commit/4d4eb22912d6ed07ada3d893a4d2e87f7ba39318))

### [0.0.59](https://github.com/uzh-bf/design-system/compare/v0.0.58...v0.0.59) (2022-10-17)


### Enhancements

* **Modal:** extend Modal with new classNames approach for multi-level styling overrides ([a06fc08](https://github.com/uzh-bf/design-system/commit/a06fc08c77e74136cedff8a0618c9c8d31a3ea1c))

### [0.0.58](https://github.com/uzh-bf/design-system/compare/v0.0.57...v0.0.58) (2022-10-16)


### Other

* **Modal:** add possibility to hide close button ([f4b7a2e](https://github.com/uzh-bf/design-system/commit/f4b7a2ea570160c893bc3f1a2174977114f5b059))

### [0.0.57](https://github.com/uzh-bf/design-system/compare/v0.0.56...v0.0.57) (2022-10-15)


### Bug Fixes

* **Select:** fixed incorrect typing of function arguments ([c8899e9](https://github.com/uzh-bf/design-system/commit/c8899e980a6940ee88145a159b71b6030be4a51b))

### [0.0.56](https://github.com/uzh-bf/design-system/compare/v0.0.55...v0.0.56) (2022-10-15)


### Features

* **Select:** add select component ([#25](https://github.com/uzh-bf/design-system/issues/25)) ([90abd02](https://github.com/uzh-bf/design-system/commit/90abd02595bc0ba8235728f92c7c884306e3f163))


### Other

* fix version of radix-ui select component ([bfaa447](https://github.com/uzh-bf/design-system/commit/bfaa447cde95a699c048ee7724d7cec31016d918))

### [0.0.55](https://github.com/uzh-bf/design-system/compare/v0.0.54...v0.0.55) (2022-10-13)


### Enhancements

* **Modal:** add escapeDisabled attribute to modal component ([#24](https://github.com/uzh-bf/design-system/issues/24)) ([629edd4](https://github.com/uzh-bf/design-system/commit/629edd46b31ff453852f741723c168d896bf6d34))

### [0.0.54](https://github.com/uzh-bf/design-system/compare/v0.0.53...v0.0.54) (2022-10-10)

### [0.0.53](https://github.com/uzh-bf/design-system/compare/v0.0.52...v0.0.53) (2022-10-10)


### Bug Fixes

* Add missing export in index ([fcd2f23](https://github.com/uzh-bf/design-system/commit/fcd2f23992d2383f772de42557daf7f81b7e6f43))

### [0.0.52](https://github.com/uzh-bf/design-system/compare/v0.0.51...v0.0.52) (2022-10-10)

### [0.0.51](https://github.com/uzh-bf/design-system/compare/v0.0.50...v0.0.51) (2022-10-03)


### Bug Fixes

* remove bold style and add bg styling based on theme ([266aecf](https://github.com/uzh-bf/design-system/commit/266aecf9ca9dae1b3f748aa88a6f2ebf5631cb89))

### [0.0.50](https://github.com/uzh-bf/design-system/compare/v0.0.49...v0.0.50) (2022-10-03)


### Features

* **Label:** add label component ([#19](https://github.com/uzh-bf/design-system/issues/19)) ([69c7e67](https://github.com/uzh-bf/design-system/commit/69c7e6766e1937940bff653ebcdf068e30634fd2))


### Other

* ensure that cursor remains default over Tooltip ([5d281fd](https://github.com/uzh-bf/design-system/commit/5d281fd0c7b4d53aa1bb6a3046a3befed3fccd90))

### [0.0.49](https://github.com/uzh-bf/design-system/compare/v0.0.48...v0.0.49) (2022-10-03)


### Features

* **Tooltip:** add tooltip component ([#18](https://github.com/uzh-bf/design-system/issues/18)) ([b584a3b](https://github.com/uzh-bf/design-system/commit/b584a3bf9a955c4a9ff7bce22d117cd68fdfc50a))

### [0.0.48](https://github.com/uzh-bf/design-system/compare/v0.0.47...v0.0.48) (2022-10-03)

### [0.0.47](https://github.com/uzh-bf/design-system/compare/v0.0.46...v0.0.47) (2022-10-03)


### Bug Fixes

* remove unused variable ([70ba1a9](https://github.com/uzh-bf/design-system/commit/70ba1a99c04b2beaaf922bb5edfe376f266b4c66))

### [0.0.46](https://github.com/uzh-bf/design-system/compare/v0.0.45...v0.0.46) (2022-09-28)


### Other

* **Dropdown:** add short explanation for data handling and props ([963ea81](https://github.com/uzh-bf/design-system/commit/963ea816f69475aeb8c8045fbb78d93947ded914))


### Enhancements

* **Dropdown:** implement possibility to use custom triggers and items as well as added select attribute ([3f5282a](https://github.com/uzh-bf/design-system/commit/3f5282a5f48f2fc4775c3b07c0e8e765208e2d77))

### [0.0.45](https://github.com/uzh-bf/design-system/compare/v0.0.44...v0.0.45) (2022-09-27)


### Features

* **Dropdown:** add dropdown component ([#15](https://github.com/uzh-bf/design-system/issues/15)) ([5423a6d](https://github.com/uzh-bf/design-system/commit/5423a6d389468d588b13649b15985df63dc5a537))

### [0.0.44](https://github.com/uzh-bf/design-system/compare/v0.0.43...v0.0.44) (2022-09-26)


### Features

* **Checkbox:** add checkbox component ([#14](https://github.com/uzh-bf/design-system/issues/14)) ([8d2489a](https://github.com/uzh-bf/design-system/commit/8d2489a0c53c713cdea5fae647ec84136f583018))

### [0.0.43](https://github.com/uzh-bf/design-system/compare/v0.0.42...v0.0.43) (2022-09-17)


### Bug Fixes

* ensure woff2 is loaded before woff ([becd0e7](https://github.com/uzh-bf/design-system/commit/becd0e702a90f53ebf828b3449ce5cdf95447764))

### [0.0.42](https://github.com/uzh-bf/design-system/compare/v0.0.40...v0.0.42) (2022-09-17)


### Bug Fixes

* ensure package.json is bumped as well ([0601083](https://github.com/uzh-bf/design-system/commit/0601083e3c0e08a13fdf76f616f0d5ab2c06d127))


### Other

* manual tag 0.0.41 ([65ba6ed](https://github.com/uzh-bf/design-system/commit/65ba6edb67b5c3978762063cd01a79e358d73458))

### [0.0.40](https://github.com/uzh-bf/design-system/compare/v0.0.39...v0.0.40) (2022-09-17)


### Enhancements

* extract font face definitions from main css ([7ba7ee8](https://github.com/uzh-bf/design-system/commit/7ba7ee86766b66dd7e0ecc337d10482e3e12dfcf))


### Other

* extend versionrc ([0781190](https://github.com/uzh-bf/design-system/commit/0781190cdf8d88a098327522b52c706a2cfb52f0))

### [0.0.39](https://github.com/uzh-bf/design-system/compare/v0.0.38...v0.0.39) (2022-09-14)


### Enhancements

* fix and enhance switch with different sizes ([#13](https://github.com/uzh-bf/design-system/issues/13)) ([3112c8d](https://github.com/uzh-bf/design-system/commit/3112c8d23997e1b57a5ae07a1923a3118afb396c))

### [0.0.38](https://github.com/uzh-bf/design-system/compare/v0.0.37...v0.0.38) (2022-09-13)


### Enhancements

* implement onClick functionality ([#12](https://github.com/uzh-bf/design-system/issues/12)) ([1f3beb8](https://github.com/uzh-bf/design-system/commit/1f3beb86229cc8c09c48a02d75575068797f184d))

### [0.0.37](https://github.com/uzh-bf/design-system/compare/v0.0.34...v0.0.37) (2022-09-12)


### Features

* **NotificationBadgeWrapper:** add notification badge wrapper component ([#10](https://github.com/uzh-bf/design-system/issues/10)) ([6b8bff4](https://github.com/uzh-bf/design-system/commit/6b8bff4ed86a3224954d72090f87d6be110dfc85))


### Other

* **release:** 0.0.35 ([18b98c9](https://github.com/uzh-bf/design-system/commit/18b98c935d7c7c3acfa233a892cffdd3d6a3b888))
* **release:** 0.0.36 ([1f8ee34](https://github.com/uzh-bf/design-system/commit/1f8ee34805e1b09b43349a338f325bfececa6dc8))


### Enhancements

* add slider component ([#11](https://github.com/uzh-bf/design-system/issues/11)) ([cdda43b](https://github.com/uzh-bf/design-system/commit/cdda43b3d2ce3a3b10b0f075b02980c878632c98))
* **Progress:** make max number optional ([9ae2fa6](https://github.com/uzh-bf/design-system/commit/9ae2fa6616572851032db7c310cd365c663d3d8d))

### [0.0.36](https://github.com/uzh-bf/design-system/compare/v0.0.35...v0.0.36) (2022-09-11)


### Enhancements

* add slider component ([#11](https://github.com/uzh-bf/design-system/issues/11)) ([cdda43b](https://github.com/uzh-bf/design-system/commit/cdda43b3d2ce3a3b10b0f075b02980c878632c98))

### [0.0.35](https://github.com/uzh-bf/design-system/compare/v0.0.34...v0.0.35) (2022-09-08)


### Features

* **NotificationBadgeWrapper:** add notification badge wrapper component ([#10](https://github.com/uzh-bf/design-system/issues/10)) ([6b8bff4](https://github.com/uzh-bf/design-system/commit/6b8bff4ed86a3224954d72090f87d6be110dfc85))

### [0.0.34](https://github.com/uzh-bf/design-system/compare/v0.0.33...v0.0.34) (2022-09-06)

### [0.0.33](https://github.com/uzh-bf/design-system/compare/v0.0.32...v0.0.33) (2022-09-06)

### [0.0.32](https://github.com/uzh-bf/design-system/compare/v0.0.31...v0.0.32) (2022-09-06)


### Other

* **Markdown:** remove markdown component and stories due to dependency conflicts on package import ([#9](https://github.com/uzh-bf/design-system/issues/9)) ([1c02d4b](https://github.com/uzh-bf/design-system/commit/1c02d4bf3c5f516726a412ecd26e59080957e192))

### [0.0.31](https://github.com/uzh-bf/design-system/compare/v0.0.30...v0.0.31) (2022-09-05)


### Features

* **Markdown:** add markdown component ([#8](https://github.com/uzh-bf/design-system/issues/8)) ([d8fd94e](https://github.com/uzh-bf/design-system/commit/d8fd94e34b16067d9fbce93abc1eeac8f1e056de))

### [0.0.30](https://github.com/uzh-bf/design-system/compare/v0.0.29...v0.0.30) (2022-09-02)


### Bug Fixes

* **Countdown:** add missing exports of countdown component ([ee3c9a4](https://github.com/uzh-bf/design-system/commit/ee3c9a49b65a97206cc0707bd78547a4d94fb3cb))

### [0.0.29](https://github.com/uzh-bf/design-system/compare/v0.0.28...v0.0.29) (2022-09-02)


### Other

* added missing export for Countdown component ([dc23426](https://github.com/uzh-bf/design-system/commit/dc23426d32c94c944b1e0c976cc3123156daee38))

### [0.0.28](https://github.com/uzh-bf/design-system/compare/v0.0.27...v0.0.28) (2022-09-02)


### Features

* **Countdown:** add countdown component ([58c7a75](https://github.com/uzh-bf/design-system/commit/58c7a75b6d7560dd99f145a6a4f5febd30d1a0fa))


### Bug Fixes

* fixed layout issues for progress bar and added corresponding story ([2a13641](https://github.com/uzh-bf/design-system/commit/2a13641a536d853092bbdbbe0133fa2697820fce))


### Enhancements

* implement Countdown and corresponding stories ([da963b0](https://github.com/uzh-bf/design-system/commit/da963b0c83d4b6275ac3c062b5ba608e98819944))

### [0.0.27](https://github.com/uzh-bf/design-system/compare/v0.0.25...v0.0.27) (2022-09-02)


### Features

* **Progress:** add progress bar component and upgrade packages ([#4](https://github.com/uzh-bf/design-system/issues/4)) ([52db72d](https://github.com/uzh-bf/design-system/commit/52db72dc5091b4a5ccccdcf07f5e5c28b6c55b7b))
* **Switch:** add switch component ([#5](https://github.com/uzh-bf/design-system/issues/5)) ([5921151](https://github.com/uzh-bf/design-system/commit/5921151464a21eb892ecbbb1b533456394d92e4a))


### Bug Fixes

* fix linter warnings for navbar ([1630d87](https://github.com/uzh-bf/design-system/commit/1630d87db77b26325c1646845c592a31ca6a7eb0))


### Other

* allow for color and height changes ([c2af5a3](https://github.com/uzh-bf/design-system/commit/c2af5a3e4461d857e8aaa68ce3088d5ae139bf2a))
* fix naming scheme ([48e0a3a](https://github.com/uzh-bf/design-system/commit/48e0a3aac5855cdafb158f5affaa6560b0207855))
* **release:** 0.0.26 ([f7d8cf8](https://github.com/uzh-bf/design-system/commit/f7d8cf88b12569320a462fea77e2afa3c09b139d))

### [0.0.26](https://github.com/uzh-bf/design-system/compare/v0.0.25...v0.0.26) (2022-08-22)


### Features

* **Progress:** add progress bar component and upgrade packages ([#4](https://github.com/uzh-bf/design-system/issues/4)) ([52db72d](https://github.com/uzh-bf/design-system/commit/52db72dc5091b4a5ccccdcf07f5e5c28b6c55b7b))
* **Switch:** add switch component ([#5](https://github.com/uzh-bf/design-system/issues/5)) ([5921151](https://github.com/uzh-bf/design-system/commit/5921151464a21eb892ecbbb1b533456394d92e4a))

### [0.0.25](https://github.com/uzh-bf/design-system/compare/v0.0.24...v0.0.25) (2022-08-08)

### [0.0.24](https://github.com/uzh-bf/design-system/compare/v0.0.23...v0.0.24) (2022-08-08)


### Bug Fixes

* **Navigation:** add export for component ([6ec1c9d](https://github.com/uzh-bf/design-system/commit/6ec1c9d5f198ab2231d28915b5c76fd94eda3b88))

### [0.0.23](https://github.com/uzh-bf/design-system/compare/v0.0.22...v0.0.23) (2022-08-08)


### Features

* **Navigation:** add navigation based on Radix NavigationMenu [#2](https://github.com/uzh-bf/design-system/issues/2)  ([69ce9c7](https://github.com/uzh-bf/design-system/commit/69ce9c7203ab8e75af2fc69c6e16d4fa742de131))


### Refactors

* extract animation config to constants ([a25f1ba](https://github.com/uzh-bf/design-system/commit/a25f1bad268fc334cc63e9fef7879818fe718877))

### [0.0.22](https://github.com/uzh-bf/design-system/compare/v0.0.21...v0.0.22) (2022-08-08)


### Bug Fixes

* disable prettier-plugin-tailwindcss for now (breaks with organize imports) ([4cfff3a](https://github.com/uzh-bf/design-system/commit/4cfff3a47186264ad4268282df7d78939e5aaf74))


### Other

* remove all peer deps to allow usage in the backend ([1f3b87d](https://github.com/uzh-bf/design-system/commit/1f3b87dd7bc98f4e3ed9b0639797e02439174d64))

### [0.0.21](https://github.com/uzh-bf/design-system/compare/v0.0.20...v0.0.21) (2022-08-08)

### [0.0.20](https://github.com/uzh-bf/design-system/compare/v0.0.19...v0.0.20) (2022-08-08)


### Other

* disable preflight globally (import on case by case basis), remove peer deps for code style tooling ([cf13678](https://github.com/uzh-bf/design-system/commit/cf13678c91e2e8e94d5321c8ad7ffd9bf63669f6))

### [0.0.19](https://github.com/uzh-bf/design-system/compare/v0.0.18...v0.0.19) (2022-07-23)


### Enhancements

* upgrade packages and add tailwindcss-radix ([103d44b](https://github.com/uzh-bf/design-system/commit/103d44b03711e2ed018a245802199d1be454ed4b))

### [0.0.18](https://github.com/uzh-bf/design-system/compare/v0.0.17...v0.0.18) (2022-07-23)


### Enhancements

* integrate prettier-plugin-tailwindcss for class sorting, add plugins to config explicitly ([5324699](https://github.com/uzh-bf/design-system/commit/5324699a2c4a0da69ba09ce33ae56fe2904968ca))

### [0.0.17](https://github.com/uzh-bf/design-system/compare/v0.0.16...v0.0.17) (2022-07-23)


### Bug Fixes

* add prettier-plugin-organize-imports to peer deps ([d2e2639](https://github.com/uzh-bf/design-system/commit/d2e263918d667edd289a75de5d08e11ae6fd28c9))

### [0.0.16](https://github.com/uzh-bf/design-system/compare/v0.0.15...v0.0.16) (2022-07-23)


### Enhancements

* add prettier-plugin-organize-imports ([583dcc1](https://github.com/uzh-bf/design-system/commit/583dcc1635e2edb5ceb18d315127ec0177ec4b39))


### Other

* downgrade node to 16 and remove npm i deps ([9e7d236](https://github.com/uzh-bf/design-system/commit/9e7d2367557178a8764e2bca317811eb1235b190))

### [0.0.15](https://github.com/uzh-bf/design-system/compare/v0.0.14...v0.0.15) (2022-07-18)


### Features

* **Prose:** add prose component with link hover state ([a2ac99d](https://github.com/uzh-bf/design-system/commit/a2ac99d5757287317a342a4094e8d2f4270c669a))


### Dependencies

* add tailwind plugins ([835b3dd](https://github.com/uzh-bf/design-system/commit/835b3ddf5b9c76a06ce6a402d976d8ad2889a20e))


### Enhancements

* **Modal:** add fullScreen mode for modal ([ce1367d](https://github.com/uzh-bf/design-system/commit/ce1367d1c3cf8db1427114ca0fb6377e00066591))

### [0.0.14](https://github.com/uzh-bf/design-system/compare/v0.0.13...v0.0.14) (2022-07-17)


### Bug Fixes

* **Header:** const before export to satisfy linter ([3a78d4e](https://github.com/uzh-bf/design-system/commit/3a78d4e2da949f0fba2f9c5765252673ab23bc10))
* **Header:** ensure React is imported ([52cf07a](https://github.com/uzh-bf/design-system/commit/52cf07a7a05c5b3f60d34964562b19f368187eda))


### Enhancements

* **build:** add husky hooks ([7003482](https://github.com/uzh-bf/design-system/commit/7003482ab38bf8ec4a36039478e82e7cce773ca3))

### [0.0.13](https://github.com/uzh-bf/design-system/compare/v0.0.12...v0.0.13) (2022-07-17)


### Bug Fixes

* **build:** ensure Header is exported from package ([687f588](https://github.com/uzh-bf/design-system/commit/687f588ffe5db969d091f3cc16b3e6b854b0340e))

### [0.0.12](https://github.com/uzh-bf/design-system/compare/v0.0.11...v0.0.12) (2022-07-17)


### Features

* **Header:** add basic header components ([4681649](https://github.com/uzh-bf/design-system/commit/4681649701857e932339304e494a16e689deb5d1))

### [0.0.11](https://github.com/uzh-bf/design-system/compare/v0.0.10...v0.0.11) (2022-07-17)


### Enhancements

* **Modal:** always show prev/next if one of both is defined, but disable unavailable options ([9063a33](https://github.com/uzh-bf/design-system/commit/9063a3399278c94d206949ea7f72e07801e29c63))


### Other

* **Button:** show the primary border if button is active ([b0097ac](https://github.com/uzh-bf/design-system/commit/b0097aca95c89e1794acabc2e4c600168fbfc538))

### [0.0.10](https://github.com/uzh-bf/design-system/compare/v0.0.9...v0.0.10) (2022-07-17)


### Bug Fixes

* **build:** move constants to separate entrypoint ([5882077](https://github.com/uzh-bf/design-system/commit/58820774bfdcbbf9d074b8275fd4cdc203267cc6))

### [0.0.9](https://github.com/uzh-bf/design-system/compare/v0.0.8...v0.0.9) (2022-07-17)


### Bug Fixes

* **ThemeProvider:** export named in addition to default ([14377df](https://github.com/uzh-bf/design-system/commit/14377df2195ecf16cb2880718e2efd661dc1dd17))

### [0.0.8](https://github.com/uzh-bf/design-system/compare/v0.0.7...v0.0.8) (2022-07-17)


### Features

* **Modal:** add generic modal with primary and secondary actions, onPrev and onNext ([62648d8](https://github.com/uzh-bf/design-system/commit/62648d84f5e3bd4ab4e53c251872291ef5354aa5))


### Enhancements

* add config types for standard-version ([cfc23d8](https://github.com/uzh-bf/design-system/commit/cfc23d8e39ff0656ed39b4885254fece3caf7930))
* **Button:** add button icon and label child components, add theme-based fill color for child SVGs ([344d449](https://github.com/uzh-bf/design-system/commit/344d449e6401ab6d48dd56098a2097d7fef74da2))
* **Button:** make button flex-row ([d2753a0](https://github.com/uzh-bf/design-system/commit/d2753a0284fb43b30b99e00d4a35f334d964f495))

### [0.0.7](https://github.com/uzh-bf/design-system/compare/v0.0.6...v0.0.7) (2022-07-17)

### [0.0.6](https://github.com/uzh-bf/design-system/compare/v0.0.5...v0.0.6) (2022-07-15)

### [0.0.5](https://github.com/uzh-bf/design-system/compare/v0.0.4...v0.0.5) (2022-07-15)


### Bug Fixes

* **ci:** ensure that access is public ([d5eb826](https://github.com/uzh-bf/design-system/commit/d5eb826264cbc57572cbc90a10e8621937bccbe1))
* **ci:** use check-version ([4bbe957](https://github.com/uzh-bf/design-system/commit/4bbe957a9b5b94b1684e820573431c46b8ae5f86))

### 0.0.4 (2022-07-13)


### Bug Fixes

* ensure publish works for both registries ([97a04a3](https://github.com/uzh-bf/design-system/commit/97a04a3389ecd3aca83c26c2621d598557aff9a0))
