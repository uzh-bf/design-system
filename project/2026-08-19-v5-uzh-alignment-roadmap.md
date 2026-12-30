# Roadmap — v5 UZH alignment: reconciling the CD conformance and consumer-driven reviews

## December 30, 2026 — acceptance

The UZH token and theme changes landed in v5. The [GA roadmap](2026-08-10-v5-ga-readiness-roadmap.md#next-implementation-packages) owns delivery order and consumer status. This document owns the visual and manual acceptance criteria. The [official release index](https://www.frontend.uzh.ch/prod/releases.json) still lists 2.11.0 first. Keep the [October source comparison](#official-styleguide-review--2026-10-23) and [ADR0005](../docs/adr/0005-uzh-corporate-design-is-a-reference-not-a-constraint.md) as the application-design baseline.

The [merged picker build](https://github.com/uzh-bf/design-system/actions/runs/52718300478) includes the [dependency update](https://github.com/uzh-bf/design-system/pull/246). It passed 704 token checks, 336 responsive and consumer override assertions and 228 interaction cases. Chromium covered keyboard navigation at 568 × 320 in both themes. The following acceptance tasks still need manual evidence.

| Owner | Required observation | Completion evidence |
| --- | --- | --- |
| Component maintainer | In both themes, open DateTimePicker at 568 × 320, navigate to the final time field, and dismiss with Escape. Also check portrait and desktop. | The popup fits after animation settles, the focused field is visible, and focus returns to its trigger. Current v5 places the final field at y=352. |
| Accessibility reviewer | Exercise validation errors, dialog background isolation and focus return, menu navigation, and chart resize with an active keyboard tooltip. | Record assistive technology, browser, OS, zoom, viewport, locale, artifact and outcome. Cover Safari and a real touch device. |
| Application owner | Compare the integrated UZH defaults with application overrides in dense forms and compact German evaluation views. | Capture synthetic examples with the exact installed package and identify which colors, focus indicators and layout rules remain application-owned. |

The checkpoints below describe earlier decisions and their original delivery state.

**Date:** 2026-08-19 · **Baseline:** `origin/v5` at `80d6f229c`, published `5.0.0-alpha.5`
**Supersedes:** `project/2026-08-01-v5-release-readiness-stacks-roadmap.md` (stacks A–D and the release sequence are all merged; it stays readable as history)
**Historical status (2026-10-18; superseded by the follow-up below):** Phase 0 decisions are recorded. Phase 1 source fixes and scoped responsive CSS are integrated with the corrected input/dependency/field stack on `rs/v5-uzh-alignment` and delivered in [draft PR214](https://github.com/uzh-bf/design-system/pull/214). Hosted checks pass at `b8d607280`; the corrected packed candidate passes the historical Klicker pilot. These drafts are unmerged. Phase 2 and full release-candidate qualification still block GA. npm still serves `5.0.0-alpha.5` on `alpha` and `4.1.8` on `latest`; the corrected local tarball is not a published release.

Historical follow-up (October 24): Phase 2 and the library qualification source are delivered
in the unmerged draft stack through [PR218](https://github.com/uzh-bf/design-system/pull/218).
The subsequent [Klicker pilot PR6652](https://github.com/uzh-bf/klicker-uzh/pull/6652)
qualifies the historical exact candidate and delivers its local routing repair.
Its retained Formik and palette/focus overrides limit new-default acceptance.
RHF parity now qualifies in DS drafts219/220, with the selected exact-candidate
GBL RHF journey qualified in draft224. The October 24 reconciliation also records
qualified [DS component draft223](https://github.com/uzh-bf/design-system/pull/223)
and [DS chart draft224](https://github.com/uzh-bf/design-system/pull/224).
GBL and Klicker remain unmerged by user ruling; integrated candidate and manual
UZH acceptance remain open. The [GA roadmap](2026-08-10-v5-ga-readiness-roadmap.md#current-execution-index--2026-10-23)
now requires full RHF/Formik capability parity, official shadcn Radix coverage
with auxiliaries, current UZH alignment and integrated/manual qualification.
The dated audits and completed plan scopes below remain historical evidence.

The [remaining sequence](2026-08-10-v5-ga-readiness-roadmap.md#next-implementation-packages)
now begins with dependency/advisory and consumer-peer reconciliation under the
[October26 review](2026-10-26-v5-dependency-compatibility-review.md), including the
14-day cutoff and all frozen fixture locks. Shared APIs/Calendar, layout/toast,
messaging/code and representative compositions qualify at their recorded draft
boundaries. [ADR0008](../docs/adr/0008-radix-compatible-shadcn-scope.md) retains the
official Radix Combobox recipe and backend exclusions. Preserve theme, focus,
locale and reduced-motion contracts through dependency changes.
Existing ADR0005 adaptations remain authoritative. Complete official-rule
traceability and integrated/manual consumer proof before any GA alignment claim;
the package's source qualification is not institutional CD certification.

## October25 implementation checkpoint

Shared APIs/Calendar, Sonner/Sidebar, unified native Panels4 and chat/Questionnaire
are qualified drafts through [235](https://github.com/uzh-bf/design-system/pull/235),
which holds2a8d3f401. New surfaces retain the ergonomic root props and supported
neutral/UZH themes. CodeBlock/highlighting and compatible utilities are source-
qualified in [draft #236](https://github.com/uzh-bf/design-system/pull/236) under
the [approved plan](2026-10-25-v5-code-highlighting-plan.md). The official
release index still lists2.11.0 and its CSS matches the October23 source receipt.
The quality package closes picker error-state contrast and records per-rule
traceability in [draft #237](https://github.com/uzh-bf/design-system/pull/237) at
`059844953`, with passing hosted CI and independent review. Representative
compositions qualify in [draft #239](https://github.com/uzh-bf/design-system/pull/239)
at `1eeeca318` under the [composition plan](2026-10-25-v5-composition-qualification-plan.md).
Manual AT/Safari/device and exact integrated consumer acceptance remain open.
The October26 dependency review changes no UZH tokens or official-rule acceptance;
this source checkpoint grants no institutional CD certification.

## Official styleguide review — 2026-10-23

The [official release index](https://www.frontend.uzh.ch/prod/releases.json)
identifies [2.11.0, released October 22](https://www.frontend.uzh.ch/prod/releases/2.11.0/index.html).
Its [compiled CSS](https://www.frontend.uzh.ch/prod/releases/2.11.0/assets/css/main.css)
was compared with 2.10.0, alongside the current component pages and
[official colour/type reference](https://www.cd.uzh.ch/de/elements.html).
The release index provides no changelog/details for 2.11.0. The findings below
are a scoped source comparison, not an exhaustive release diff or a new live
product accessibility audit. Raw public-source receipts remain ignored locally.

| Area                        | Current official evidence                                                                                                                                                       | v5 disposition and acceptance                                                                                                                                                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Palette and semantics       | The corporate manual supplies official swatches; the web guide's form messages use functional green/red with tinted backgrounds                                                 | Keep the recorded official-family/house-family distinction and legacy aliases through v5. Our semantic status assignments are application choices; verify every intended text/fill pair rather than calling the mapping an official prescription |
| Typography                  | The guide labels its family Source Sans Pro and regular/semibold weights; its CSS serves SourceSans3 regular, italic, semibold and semibold-italic WOFF2 assets                 | Verify the package's Source Sans 3 delivery, fallback, loading, weight and text metrics. Retain ADR0005's application scale/weights; do not reinstate obsolete cached weight or heading-size claims                                              |
| Buttons and forms           | Sampled `.Button`, `.Input`, `.Select` and `.FormMessage` declaration blocks match 2.10.0; the base button remains neutral, weight 400 and pill-shaped                          | Keep the accepted application geometry and action semantics. Required/readonly/disabled, autocomplete, descriptions and linked error recovery belong in the RHF parity and accessibility matrices                                                |
| Keyboard focus              | FlyingFocus remains an animated shared indicator. Its outer/inner pseudo-element offsets changed from -19/-18px to -13/-12px; FocusOnly dropped prefixed clip-path declarations | Record this actual 2.11 delta. Retain the per-control application indicator; qualify visibility, contrast, clipping, overlays and reduced motion independently. Copying the shared indicator or its global outline suppression is not required   |
| Tables and adaptive layouts | Sampled `.Table` rules match 2.10.0; no new universal light-blue header rule was established                                                                                    | Retain settled header/body wrapping choices and verify overflow, zoom and compact layouts. Shared source declarations alone establish no browser or assistive-technology pass                                                                    |

The 2.10/2.11 CSS hashes are respectively
`2df715e4f4ec8e8f674bdd7ae3126bf7fa2b425da4c5788c495d678eb27390b8`
and `48a5dc275818ff67e967d712b501b6659b00a48e1974c9c4a45ed5e85e7742f8`.
A changed stylesheet does not invalidate unchanged sampled component rules.

[UZH's web policy](https://www.kommunikation.uzh.ch/de/web/policies/cd.html)
describes Web-CD as binding for UZH websites, including sites outside its CMS.
[ADR0005](../docs/adr/0005-uzh-corporate-design-is-a-reference-not-a-constraint.md)
records this project's application adaptations; it grants no institutional
exemption or conformance certificate. Maintain a traceability row for each
applicable official rule: source/version, implementation, adaptation rationale,
consumer surface and actual verification. Use official logo assets where needed;
typographic recreations are not official assets.

### Per-rule traceability inventory

This finite inventory covers 15 applicable rules: three palette/naming rows
(30 official family rungs, 10 house-family rungs and six legacy aliases) and 12
cross-cutting rules. Official content-page blocks, CMS navigation, photography
and page patterns without a design-system component are application-owned and
outside this package. The source of record is the 2.11.0 release index and
compiled CSS above, the public [CD elements](https://www.cd.uzh.ch/de/elements.html)
and the [Web-CD policy](https://www.kommunikation.uzh.ch/de/web/policies/cd.html).
The rows record source traceability and actual evidence available at this
checkpoint. They do not establish institutional conformance, an exemption or CD
certification.

| Rule and official source/version                                                                                                                                                                                                              | Design-system implementation or adaptation                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Affected application surface                                                 | Evidence actually available                                                                                                                                                                                                                                                                                                                                                                                                                                         | Pending consumer or manual check                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. **Official colour families/rungs.** The CD manual publishes Blue, Berry, Cyan, Apple, Gold and Orange in six swatches each; the DS selects five swatches per family and assigns its own `100/80/60/40/20` rung labels.                                                            | Adopted in `packages/design-system/src/tailwind.css:45-81`. The rung labels are family labels, not a lightness ordering. ADR0003 permits a complete consumer-owned primary-ramp override and keeps other UZH tokens design-system-owned.                                                                                                                                                                                                                                                          | UZH theme, solid and tinted components, charts and consumer ramps.           | The six families and all five rungs are static public declarations. Packed CSS asserts their emitted names and values in `packages/design-system/tests/theme-contract/verify-packed-css.mjs:108-194`; the token contract covers the resolved UZH ramp.                                                                                                                                                                                                              | Verify every application-specific text/fill pairing at the point of use, including charts and consumer-supplied ramps. Branded consumer values remain consumer-owned.                                                    |
| 2. **House-family naming.** Families without an official UZH counterpart are outside the UZH colour families; ADR0005 assigns the house naming rule.                                                                                          | `df-grey` and `df-darkgreen` each have five rungs in `packages/design-system/src/tailwind.css:82-93`. They are intentionally not presented as UZH families ([ADR0005](../docs/adr/0005-uzh-corporate-design-is-a-reference-not-a-constraint.md), lines 17-20 and 59-61).                                                                                                                                                                                                                          | Neutral themes and application-owned house accents; not UZH brand surfaces.  | Static public declarations and the packed-family assertions at `verify-packed-css.mjs:108-194`.                                                                                                                                                                                                                                                                                                                                                                     | Consumers must keep house colours out of UZH-brand claims and verify their own text/fill pairs.                                                                                                                          |
| 3. **Deprecated aliases.** ADR0005 requires official names while existing call sites migrate through 5.x.                                                                                                                                     | `packages/design-system/src/tailwind.css:95-131` maps `uzh-red`, `uzh-yellow`, `uzh-lightgreen`, `uzh-turqoise`, `uzh-grey` and `uzh-darkgreen` (and their rungs) to the canonical official or house families.                                                                                                                                                                                                                                                                                    | Consumers retaining legacy token names during the 5.x migration.             | Packed CSS asserts the six alias mappings at `verify-packed-css.mjs:108-194`. The deprecated swatch story exercises legacy aliases but is not evidence for every canonical family/rung (`ThemeExtensionContract.stories.tsx:115-157`).                                                                                                                                                                                                                              | Inspect consumer render output and migrate names by v6. Deprecation testing does not prove every adopted call site changed visually.                                                                                     |
| 4. **Typography and font delivery.** 2.11.0 CSS labels the family Source Sans Pro and serves SourceSans3 Regular, Italic, Semibold and Semibold-Italic; the cached `uzh-Fonts.html` page labels the specimen weights 400 and 600.             | Source Sans 3 is loaded as self-hosted normal and italic variable WOFF2 for Latin and Latin-ext, weights 200-900, in `packages/design-system/src/fonts.css:16-92`. JetBrains Mono is separately self-hosted. The UZH stack is in `packages/design-system/src/themes.css:90-97`; no runtime Google Fonts import remains.                                                                                                                                                                           | All UZH text and code surfaces.                                              | Source declarations and the packed UZH font-token assertion at `packages/design-system/tests/theme-contract/verify-packed-css.mjs:269-276`. The CodeBlock/highlighting source is qualified at `f654685e6` in [draft #236](https://github.com/uzh-bf/design-system/pull/236); the integrated quality head `059844953` also passed package and both Next-bundler checks.                                                                                                                                                                                        | Verify packaged asset resolution, fallback and missing-glyph rendering, text scaling, Safari/device rendering and an exact integrated-head font-loading check.                                                           |
| 5. **Application heading/type scale.** 2.11.0 `.richtext` headings are 42/26/18/16/14/14px at weight 600.                                                                                                                                     | ADR0005 retains the accepted application scale: `Header` H1/H2/H3/H4 use 24/20/18/16px semibold in `packages/design-system/src/Header.tsx:25-101`; `Prose` owns heading rhythm and 24/20/18px prose headings in `packages/design-system/src/Prose.tsx:31-36`.                                                                                                                                                                                                                                     | Headers, prose and dense application pages.                                  | `packages/design-system/tests/contracts/theme-extension-ui.spec.ts:364,428-439` checks margin-zero H1 and Prose heading spacing. The type scale is a recorded ADR0005 adaptation.                                                                                                                                                                                                                                                                                   | Browser text scaling, long localized headings and consumer page hierarchy remain manual. This is not an official-size claim.                                                                                             |
| 6. **Application control geometry.** 2.11.0 `.Button`, `.Input` and `.Select` use website sizing and a pill button; ADR0005 records dense-application geometry as a design adaptation.                                                        | `packages/design-system/src/ui/button.tsx:7-34` supplies a 24/32/40/48px control ladder, 6px base radius and 3px focus ring; the legacy `Button` wrapper maps sm/md/lg to 32/40/48px in `packages/design-system/src/Button.tsx:69,97-127`. Inputs are 40px in `packages/design-system/src/ui/input.tsx:12-24`; Select exposes default/sm triggers in `packages/design-system/src/ui/select.tsx:27-55`.                                                                                            | Buttons, inputs, selects and field compositions.                             | Source declarations implement the accepted geometry. The current source slice reports build/type/contract success; quality head `059844953` passed the recorded 737 contract/smoke checks and hosted CI.                                                                                                                                                                                                                                                                                                     | Verify touch targets, wrapping, zoom, RTL and compact consumer layouts in browser/manual review. The website pill is an explicit adaptation, not a reproduction claim.                                                   |
| 7. **Status/error semantic pairs.** 2.11.0 `.FormMessage` uses functional green/red with 5% tints; the CD elements page supplies palette evidence but does not prescribe the library's semantic role assignment.                              | UZH success/warning/info/destructive/notification token pairs are in `packages/design-system/src/themes.css:113-137`; neutral-status and destructive pairs are in `themes.css:67-85`. These role assignments are project choices per ADR0005.                                                                                                                                                                                                                                                     | Alerts, field messages, badges, notifications and status surfaces.           | Packed expected token values are asserted at `packages/design-system/tests/theme-contract/verify-packed-css.mjs:317-420`. `field-ux.spec.ts:178-337,605,633` defines alert association, invalid-state, clearing and serious/critical axe scenarios; current source-slice contract status is not a final exact-head or consumer pass.                                                                                                                                | Measure and review every actual foreground/fill/icon pairing on distinct surfaces; inspect notification, disabled and overridden consumer states.                                                                        |
| 8. **Picker empty-error contrast.** 2.11.0 supplies the input/error pattern; the DS token graph supplies the UZH error fill. This is an application-quality requirement rather than an official semantic-colour prescription.                         | The newly reproduced UZH empty-error placeholder contrast was **4.44:1**, below the 4.5:1 text target. The qualified quality fix applies the existing `text-content-secondary` foreground only to the empty invalid value states in `packages/design-system/src/DatePicker.tsx:203-207` and `packages/design-system/src/DatetimePicker.tsx:904-908`; it does not change the palette. `yearRange` navigation is part of the same qualified source (`DatetimePicker.tsx:640-646,701-702,766-769`). | DatePicker, DateTimePicker, RHF/Formik pickers and their empty/error states. | Local contrast tests now cover neutral-light, neutral-dark and UZH-light at `packages/design-system/tests/contracts/calendar-locale.spec.ts:502,601-642`; the current source slice reports 26 contracts and package checks passing. Quality head `059844953` passed the focused contrast contracts, package checks, independent review and hosted CI; the defect is closed at that draft boundary.                                                                                                                  | Exact consumer acceptance and manual assistive-technology evidence remain separate. Recheck selected values, caller class-slot precedence, forced colors and consumer overrides.  |
| 9. **Links.** 2.11.0 `.richtext a` distinguishes normal and visited link presentation.                                                                                                                                                        | Theme link tokens are in `packages/design-system/src/themes.css:81-85,139-141,198-224`; `Prose` applies normal and visited classes in `packages/design-system/src/Prose.tsx:31-36`.                                                                                                                                                                                                                                                                                                               | Prose and application-owned anchors.                                         | `verify-packed-css.mjs:841-872` proves the packed visited selector targets its anchor by substituting `:link`, because browser history is not script-visible. Token values and the UZH contrast comments are source evidence, not a live visited-state test.                                                                                                                                                                                                        | Manually inspect real visited presentation, non-Prose anchors, links on each surface, focus/underline distinction and overridden consumer CSS.                                                                           |
| 10. **Keyboard focus.** 2.11.0 uses `#FlyingFocus`; its outer/inner offsets are `-13px/-12px`, and its input focus also changes background and border. ADR0005 retains per-control application rings instead of copying the shared indicator. | UZH `--ring` and sidebar ring bridge to the primary ramp in `packages/design-system/src/themes.css:143-152`; Button/Input publish a 3px focus-visible ring (`ui/button.tsx:7-34`, `ui/input.tsx:17-20`). Complete consumer primary overrides update the ring through ADR0003.                                                                                                                                                                                                                     | Controls, sidebar/navigation, overlays, menus and keyboard journeys.         | `theme-extension-ui.spec.ts:218-251` checks computed primary focus rings and ramp bridges; `shared-interactions.spec.ts:247-274` defines menu Tab/Shift+Tab containment and Escape restoration. Runtime isolation reproduced `aria-hidden-focus` for bare Radix and DS modal Dropdown/Context outside Ladle while Tab/Shift+Tab stayed contained and Escape restored the opener; Menubar passed. This remains a GA/manual gate, not a clean opened-menu axe result. | Run the open-menu axe/manual AT gate, plus contrast, clipping, overlays, reduced motion, RTL and keyboard journeys across every surface. The browser-runtime menu observations require exact-head/manual reconfirmation. |
| 11. **Forms: React Hook Form.** 2.11.0 `.Input`, `.Select` and `.FormMessage` define visible labels/errors; ADR0006 assigns validation timing and adapter associations for the application layer.                                             | Eleven RHF adapters are exported from `packages/design-system/src/react-hook-form.ts:3-13`. Their shared shell defaults to inline errors and associates labels, descriptions, invalid state and one message in `packages/design-system/src/forms/RhfField.tsx:9-90`; applications own modes, rules and resolvers per ADR0006.                                                                                                                                                                     | RHF forms, pickers and composed application fields.                          | `tests/contracts/rhf-fields.spec.ts:133-377` covers linked errors, message-less invalid state, blur, refs, disabled state and error timing; `field-ux.spec.ts:489-643` covers RHF references, alerts, clearing and axe states; `tests/rsc/next-consumer/tests/rhf.spec.ts` covers packed hydration/submission/errors. The recorded quality head `059844953` passed these contract and packed Next checks; integrated consumer acceptance remains separate.                                                                          | Exercise every adapter and resolver mode in representative consumer forms, including server errors, suppression, keyboard and AT. Existing historical downstream evidence does not prove the new head.                   |
| 12. **Forms: Formik.** The official form pattern is visual; retaining the Formik adapter family through v5 is a repository compatibility decision.                                                                                            | Ten `Formik*` picker/text/select/switch/pin/colour wrappers remain under `packages/design-system/src/forms/`. They are frozen/deprecated for v5 with removal planned for v6 (for example `FormikTextField.tsx:77-79`) and use Formik touch behavior rather than ADR0006's retimed RHF defaults.                                                                                                                                                                                                   | Existing consumer Formik forms and pickers.                                  | `calendar-locale.spec.ts:367-446` defines Formik empty/invalid/error/disabled and reset/selection cases; `rhf-fields.spec.ts:456-483` covers the shared PIN's Formik touch/reset behavior. Broader Formik parity is not implied by those focused contracts.                                                                                                                                                                                                         | Run the retained Formik families in representative consumer forms and record remaining validation/accessibility gaps. Verify at the exact integrated head.                                                               |
| 13. **Tables and adaptive application layout.** 2.11.0 `.richtext table` supplies content-table styling; no universal light-blue application-table header rule was established by the sampled 2.11.0 rules.                                   | `packages/design-system/src/ui/table.tsx:7-103` provides a wrapped, horizontally scrollable table, muted header and normally wrapping body cells. Legacy sortable Table retains `aria-sort` and keyboard controls in `packages/design-system/src/Table.tsx:183-224`.                                                                                                                                                                                                                              | Dashboards, data tables, dense pages and compact/mobile compositions.        | `theme-extension-ui.spec.ts:365-371,446-449,495-497` checks full-width tabs, normal cell wrapping, an explicit nowrap override and no document horizontal overflow at 390/1440 in the reference composition; `tests/smoke/test-selectors.spec.ts` covers the legacy Table selector/root.                                                                                                                                                                            | Verify application zoom, dense and long-cell tables, compact navigation and AT table navigation. One reference composition is not a universal layout pass.                                                               |
| 14. **Application-owned logo assets.** The 2.11.0 index links the official Logo component page; UZH Web-CD applies to branded application presentation.                                                                                       | The design-system source contains no official logo component or bundled logo asset. Logo selection and placement are application-owned; typographic recreations are not official assets.                                                                                                                                                                                                                                                                                                          | Site headers, app shells, login screens and branded application chrome.      | Source inventory found no UZH logo component/asset; this row is therefore a delivery boundary, not a library implementation.                                                                                                                                                                                                                                                                                                                                        | Consumers must use official logo assets where the application's brand policy requires them and retain their own asset/usage evidence. No consumer inspection occurred in this package.                                   |
| 15. **Unsupported UZH dark.** The official styleguide is a light website reference; the library retains UZH-dark CSS for compatibility only.                                                                                                  | `packages/design-system/src/themes.css:208-224` retains compatibility remaps. The comment and [ADR0005](../docs/adr/0005-uzh-corporate-design-is-a-reference-not-a-constraint.md), lines 48-50, declare UZH dark unsupported and outside current accessibility/VRT qualification.                                                                                                                                                                                                                 | UZH applications selecting the `dark` class/axis.                            | Packed token tests include UZH-dark roots; token emission proves neither visual equivalence nor accessibility. Current supported-theme work covers neutral light/dark and UZH light.                                                                                                                                                                                                                                                                                | No support claim is made. An application choosing UZH dark owns qualification; institutional conformance or a support-status change needs a named ruling.                                                                |

The current source slice passes 737 contracts/smokes, four changed-story accessibility checks, type/compiler, build, size-budget, packed peer/runtime and both Next-bundler checks. Those checks qualify quality head `059844953`. Exact integrated consumer, browser,
screen-reader, Safari/device and manual accessibility acceptance remain separate. [Questionnaire draft #235](https://github.com/uzh-bf/design-system/pull/235) and [CodeBlock draft #236](https://github.com/uzh-bf/design-system/pull/236)
source qualification remains distinct from integrated consumer acceptance or deployment.

The neutral and UZH themes share behavior. The UZH theme must carry its verified
brand values consistently through focus, errors, overlays and auxiliary widgets.
The existing unsupported UZH-dark posture remains explicit; upstream RTL
capabilities need an inventory and keyboard/layout proof. A requirement for
institutional conformance or a change to that dark-mode posture needs a named
ruling rather than a silent interpretation of “alignment.”

## Release scope clarification — 2026-10-23

The October 23 user requirements supersede the broad “anything additive can
follow in a minor” rule below. Full RHF parity and official Radix capabilities,
including their required variants, recipes and auxiliary integrations, are v5 GA
requirements even where additive. Unrelated application conveniences may remain
5.1. Preserve Formik through v5; remove its public exports/types/runtime only in
v6, alongside separately planned convergence. Completed Phase 1/2 delivery is
not reopened; the expanded coverage and integrated acceptance are new work.

## Official-source correction — 2026-10-18

The [official styleguide link](https://www.frontend.uzh.ch/style/) is reachable;
its release list currently identifies [2.10.0, dated June 10, 2026](https://www.frontend.uzh.ch/prod/releases/2.10.0/index.html).
The comparison below is corrected against that release's [CSS](https://www.frontend.uzh.ch/prod/releases/2.10.0/assets/css/main.css)
and component documentation. The colour manual supplies palette values; the
styleguide supplies web defaults and functional colours. The reconstructed bundle
and cached local distillation do not establish official requirements.

The accepted application-design posture remains in place. It does not establish
strict CD conformance or an institutional exemption: the [UZH Web-CD policy](https://www.kommunikation.uzh.ch/de/web/policies/cd.html)
also covers non-CMS websites. Qualification of an application and its branding
remains separate from the package's theme mechanism.

## Historical reconciliation — 2026-08-19

**Corrected 2026-08-19, after reading the bundle's own documentation.** An earlier draft of this roadmap called the relationship between the two source documents a spec-authority conflict and made naming an authority the release-blocking gate. That was wrong, and the bundle says so itself.

`GAPS-RESOLVED.md` opens by describing itself as a "reconciliation of the UZH-BF design-system reference against the upstream public export surface … read from `uzh-bf/design-system@main`", states that "this reference is an **AI reconstruction** with known internal conflicts", and tags every brand-colour line in its own source with `/* VERIFY vs official UZH CD */`. `DESIGN.md` says the same in one line: "Everything below is reconstructed from the public `uzh-bf/design-system` monorepo."

So the bundle is a **derived description of our own v4 library**, produced by an agent, which explicitly defers to official UZH sources. It is not a competing authority. The official colour manual and Frontend Styleguide supply different parts of the reference; a palette swatch does not by itself prescribe a component's semantic role.

That collapses most of what the earlier draft filed as rulings into facts:

- **The bundle's status hues are drawn from the CD palette.** Cyan, Apple, Gold, Orange and Berry supply official swatches. Assigning them to info/success/warning/error and choosing their fill/accent/text pairs are project decisions. The official web templates instead use functional green/red values and 5% tints in `.FormMessage--inner`; palette provenance does not make our status recipe an official requirement. The implemented Berry error-text exception preserves contrast on the Orange tint.
- **The ladder is chromatic, and it is published.** `GAPS-RESOLVED.md` #4 asks whether the mid-ladder is chromatic or a mechanical opacity fade of `#0028A5`. The CD manual answers it: Blue shade 1 is `#BDC9E8`, exactly the value the bundle used. Chromatic, from the table. No ruling needed, and finding B1's premise that the ladder "should be mechanical 25% fades" is contradicted by the manual.
- **`#DC6027` is not a UZH colour.** It appears in no CD family. `DESIGN.md` asserts it as the secondary and calls it "UZH Red"; the same bundle's `GAPS-RESOLVED.md` #2 says the secondary is unruled with Berry `#BF0D3E` as the candidate. That is the bundle contradicting itself, not two authorities disagreeing.
- **The official default button is neutral.** Release 2.10.0 uses `#FAFAFA` with `#666666` text for `.Button`. Our root Button defaults to outline, and the primitive secondary variant uses neutral `--secondary`; the separate `--theme-color-secondary-*` family is Berry. This distinction does not establish a universal prohibition on coloured actions or certify every consumer's use of the family utilities.

**The remaining decision at that review was the application-design posture.** The official web patterns include content pages, pill buttons and a dedicated Flyingfocus keyboard indicator. This library is a **dense application toolkit**. Phase 0 recorded the project's adaptation of geometry, type scale, focus and table treatment; it did not rule on institutional applicability or certify a consumer's CD conformance.

## The GA boundary, and why the ruling is urgent

The original visual-change rule below still prevents deferring changed defaults.
The October 23 scope clarification additionally pulls the agreed additive
RHF/Radix capabilities into GA:

> Anything that changes what already-written consumer code renders must land before 5.0.0 GA. Anything purely additive can follow in a minor.

The token-model work fails that test hard. Adding interaction-state tokens and rewiring button and menu states to them (finding B1) re-values tokens that 84 call sites across 45 Klicker files depend on. Land it after GA and it is a 6.0. So:

| Release | Contents | Rationale |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| **5.0.0 GA** | All A-defects, all six CD defects, every token value and naming decision, every changed visual default, the migration-guide delta table, full RHF parity and required official Radix APIs/auxiliaries | Breaking or visual — cannot move later |
| **5.1** | Purely additive API: `Modal size`, non-upstream Button `destructive-outline` / `success`, Accordion size variants, form `fullWidth`, exported type-scale token | New surface, no existing rendering changes |
| **6.0** | The legacy-wrapper convergence (finding C15), removal of the deprecated `--color-uzh-*` families | Architectural; needs an ADR of its own |

Phase 0 was on the GA critical path. Its decisions below are settled; Phase 2 implements them before GA.

## What the two reviews say about the same things

Read this table with the correction above in hand: the consumer review's column reports what the bundle claims, and the bundle is a reconstruction that defers to the manual. Where the two columns diverge on a brand value, the manual wins by default and the row is a defect in the bundle, not an open question.

| Subject | CD review | Consumer review | Disposition |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Secondary colour | #14 — Berry `#BF0D3E`, verified official, keep | B5 — `DESIGN.md` says `#DC6027`; v5 pre-empted an unruled question | **`#DC6027` is off-palette. Berry remains an accent family; default/secondary button variants are neutral. Palette names and action semantics are distinct contracts** |
| Warning hue | #14 — Gold `#FFC845`, verified official, keep | B5 — spec says gold `#F3AB00` | **Both are official Gold swatches. Phase 0 selects shade 4 for the application accent; that selection is a project decision** |
| Focus ring | #12 — point `--default-ring-color` at `--color-ring` (solid UZH Blue) | B4 — bundle specifies translucent `rgba(0,40,165,0.18)` at 3px | **Keep the ruled per-control indicator and fix internal ring consistency. Official 2.10.0 also has Flyingfocus; the earlier border-only premise was incorrect** |
| Tint ladder | #17 — non-monotonic but all values official; document the intent. #6 — one interpolated Berry step is not official | B1 — ladder should be mechanical 25% fades, with separate `primary-hover` / `-pressed` / `-container` tokens | **Half settled. The ladder is chromatic and published, so the "mechanical fades" premise is wrong; the interaction-state tokens B1 asks for are still a real and breaking gap** |
| Legacy `--color-uzh-*` | #10 — six families carry off-palette values, deprecate | B3 — five specced accent ladders are missing | **Realign four families to official names and values; identify grey/darkgreen as house families. Preserve deprecated aliases through 5.x** |
| Hardcoded hex | #16 — five files bypass tokens | B2 — 168 arbitrary-hex occurrences in the August published `dist` | **Same defect; refresh the owned-default inventory before implementation** |
| Type scale | #9 — app-sized vs CD-sized, needs a recorded decision | B6 — not exported · C11 — headings bake in margin | **One typography package** |
| Buttons | #7 pill radius · #8 size ladder | C2 — missing `icon-sm`, filled hover on borderless, no semantic outlines | **Phase 0 keeps application geometry; Phase 2 handles changed defaults and Phase 3 the additive variants** |
| Tables | #11 — cached claim that the CD header must be light blue | C14 — `whitespace-nowrap` on every cell | **The current guide styles tables, but the blanket light-blue header requirement was not established. Keep the ruled header treatment; review body wrapping as application UX** |

### Historical evidence — verified 2026-08-19

Three claims were reproduced against the published `5.0.0-alpha.5` tarball rather than taken on trust, because the first phase is built on them:

- **A1 holds design-system side.** `dist/design-system.css` declares `@layer components;` empty at line 747 and emits everything into `@layer utilities` from line 749 — `.text-center` at 4395, `.sm\:text-left` at 7850. A consumer's Tailwind appends its own `@layer utilities` after ours, so a consumer-authored base utility beats our responsive variant at every viewport. `README.md:47-50` does tell consumers not to `@source` the package, so a consumer following the documentation is exposed. This is a real every-consumer bug, not a Klicker build-config issue.
- **B2's count is exact.** 168 arbitrary-hex class occurrences across 116 dist modules, with the same distribution the review reports (`#111111` ×53, `#FAFAFA` ×39, `#E0E0E0` ×28, `#666666` ×24, `#EFEFEF` ×10, `#A3A3A3` ×6, `#333333` ×5, `#252525` ×3).
- **The bare `frontend.uzh.ch` host failed in August.** The October 18 check followed UZH's actual `www.frontend.uzh.ch` link and retrieved release 2.10.0. Its current source supersedes cached 2.9.0 descriptions of focus, button weights and table headers.
- **The bundle's provenance is stated in the bundle.** `SKILL.md` describes it as a prototyping skill shipping "typographic recreations" of the logos; `DESIGN.md` says it is "reconstructed from the public `uzh-bf/design-system` monorepo"; `GAPS-RESOLVED.md` calls itself an AI reconstruction read from `@main` and tags every brand colour `/* VERIFY vs official UZH CD */`. Because it reconstructs `main` — that is, v4 — a bundle/v5 difference may be documenting a deliberate v5 change rather than a v5 regression, and each B-finding needs reading that way.

## Phase 0 — the decision gate (you, via `$grill-with-docs`)

Not an authority ruling. One posture decision plus a short tail of treatments the manual is silent on.

### Round 1 rulings — settled 2026-08-19

- **Posture: (c) inspiration only.** The project chooses an application adaptation: the palette and Source Sans 3 carry recognisability; geometry, density, control sizing, focus affordance and type scale follow application ergonomics. This records an internal decision, not an institutional exemption. CD #7/#8/#9/#11 remain closed as "keep what we ship, record the decision"; the per-control focus indicator is also retained. CD #12 survives as an internal consistency fix.
- **Dark theme: not supported for now.** It drops out of the a11y and VRT obligation set and is documented as unsupported. Disposition of the existing `.dark` blocks is a round-2 question.
- **Colour families: align to the official UZH families**, and the mapping covers more than blue and berry — cyan, gold, apple and orange all have official counterparts to the legacy names. Scope and cost are round-2 questions, because the consumer measurement below changes the economics.

Recorded in [ADR 0005](../docs/adr/0005-uzh-corporate-design-is-a-reference-not-a-constraint.md), tracked on the implementation branch. The ADR records the intended ring contract; Phase 2 still needs to align `--default-ring-color` in source.

### Round 2 rulings — settled 2026-08-19

- **Realign all four mappable families**: `red`→Orange, `yellow`→Gold, `lightgreen`→Apple, `turqoise`→Cyan. Includes `red` despite 198 consumer occurrences, because all of them move together and `#dc6027` is the value that reads least like UZH.
- **Keep `darkgreen` and `grey`, and move them out of the `uzh-` namespace.** Neither has an official counterpart — the manual has no dark green family, and its neutrals are an achromatic flat list rather than a five-shade family. Breaking 86 consumer files to delete them buys nothing; the rename is what stops the `uzh-` prefix implying brand backing.
- **Family mapping:** `-100` selects the base for Blue, Berry and Orange, and shade 4 for Cyan, Apple and Gold; `-20` selects shade 1. These labels do not guarantee a lightness ordering: the retained Blue `-80` is darker than Blue `-100`. Blue remains unchanged; Berry retains its family except for the scheduled `berry-80` correction to the published shade 4. Gold resolves to `#F3AB00` by project choice.
- **Drop the font-weight change (CD #3 / #4).** The project retains its application weight scale. The official specimens show Regular and Semibold faces; that does not turn their defaults into a new implementation requirement for this package.
- **Dark theme CSS stays dormant.** The `[data-theme='uzh'].dark` and `.dark [data-theme='uzh']` blocks remain in `themes.css`, documented as unsupported, out of the a11y inventory and VRT set. Deleting them would be a breaking change for any consumer currently setting the class.

### Round 3 rulings — settled 2026-08-20

- **Realigned families take official names** — `uzh-orange`, `uzh-gold`, `uzh-apple`, `uzh-cyan` — with the legacy names surviving as deprecated aliases pointing at the new values through 5.x and removed in 6.0. Consumers do nothing at GA: call sites keep compiling and change colour, and the rename becomes a codemod on their own schedule. This is also the only chance to fix the `turqoise` misspelling without spending a second break on it.
- **The two house families move to a `df-` prefix**: `df-grey` and `df-darkgreen`. The prefix is the point — it stops a colour with no manual backing from reading as a brand claim.
- **Status surfaces keep tinted fills.** The recorded project recipe selects shade 1 as fill and shade 5 as text; this is design intent, not a claim that the complete token map already ships or an official semantic rule. Phase 2 still coordinates the tokens and verifies intended pairs, including the contrast-driven error treatment implemented in Phase 1. `DESIGN.md`'s "don't fill alert backgrounds" line is contradicted by its own `Alert.jsx` and status table.
- **Badge default becomes the container tint** (blue-20 fill, blue-100 text) with solid kept as a variant. It aligns badges with the selected-state surface used by tabs and toggles, and at 17 usages across 9 files it is the cheapest default change in the roadmap.
- **Modal keeps the inset divider.** The full-bleed `#FAFAFA` band appears only in a preview page of the reconstruction, contradicted by the reconstruction's own `Modal.jsx`.

Vocabulary from these rulings is tracked in [CONTEXT.md](../CONTEXT.md).

**Phase 0 is closed.** Its decisions are sufficient to plan Phase 2. Phase 4 still needs its own architectural decision before implementation.

### Historical Round 1 questions — resolved above

**The root: how closely should this application toolkit reproduce the official website patterns?** The current guide's base `.Button` is 14px/400 with a 100px radius; large buttons use 16px/600. Keyboard focus includes Flyingfocus, and input focus changes a light-blue background and border. This library builds dashboards, tables and forms. The three postures considered were:

- **(a) Literal reproduction** — follow the official website component patterns, including typography, pills and Flyingfocus. Full application acceptance would still be required; no accessibility or brand-approval verdict follows from copying individual defaults.
- **(b) Palette-and-type binding** — follow official palette/type defaults and choose application geometry, density, control sizing and focus affordance explicitly. Status-role assignments remain separate from palette provenance.
- **(c) Inspiration only** — the manual is a reference, application ergonomics decide.

The original recommendation was (b); the accepted project choice was (c), recorded above. That choice does not establish an institutional applicability ruling or guarantee a consumer's brand acceptance.

This one answer settles four items at once — button shape (CD #7) and the size ladder (#8), the type scale (#9), the focus treatment (#12 and B4), and the table header (#11).

**Independent of the root:**

- **Dark theme (CD #13).** v5 retains UZH-dark CSS for compatibility. The recorded decision leaves it unsupported and outside the current accessibility/VRT qualification.
- **Legacy `--color-uzh-*` families (CD #10).** `tailwind.css` defines eight: `berry`, `blue`, `darkgreen`, `grey`, `lightgreen`, `red`, `turqoise` (misspelled), `yellow`. Blue uses official selected swatches; Berry has the recorded `-80` exception. The other six retain legacy values pending the official/house-family realignment.

  **Corrected: these are not unused.** The CD review's "no shipped `.tsx` uses them, only stories" is true of the design system's own components — zero utility-class uses on `origin/v5` — and badly wrong for consumers. Measured on the Klicker worktree `rs/ds-v5-alpha5-upgrade`, the eight families account for **1,500 occurrences**: blue 555 (46 files), grey 379 (71), berry 299 (22), red 198 (45), darkgreen 38 (15), yellow 19 (6), lightgreen 6 (1), turqoise 6 (1). This is the most heavily used part of the public surface in the reference consumer, larger than every component override in the review combined. Of that, 646 occurrences sit on the six off-palette families, and 577 of those are `grey` and `red` alone. Any realignment is a visible change at consumer call sites, not a free cleanup.

### Historical Round 2 questions — resolved above

These were queued behind the posture decision; the recorded rulings above supersede their open-question wording:

1. **Alert fills** — tinted status backgrounds (shipped, and the bundle's own `Alert.jsx` and status table) or white with coloured text and icon (`DESIGN.md`'s explicit "don't fill alert backgrounds with color"). The bundle is split against itself. The official web templates also have green/red tinted form messages; our palette-based semantic assignment is a project choice.
2. **Badge fill** — solid primary (shipped), container tint `#CCD4ED`, or neutral. `GAPS-RESOLVED.md` #5 lists this as unruled and v5 shipped a third option.
3. **Modal footer band** — the full-bleed `#FAFAFA` band the preview shows, or the inset divider both the bundle's `Modal.jsx` and v5 ship.

The recorded project choices retain tinted status surfaces and select a container-tint badge. The colour manual supplies swatches rather than prescribing those component defaults; intended text/fill pairs need their own contrast evidence.

**Consumer context:** the August pilot supplied the measurements above. On October 18, the user approved temporary lifecycle changes and exact-version exceptions for 44 Radix versions blocked by the consumer's 14-day policy. The corrected packed candidate installs and its 245 build files match the tarball. The container production build and real Formik save/reload, validation, responsive modal and dropdown checks pass. Configuration and lockfile were restored byte-for-byte; the checkout is clean and provider stopped with zero routes. This qualifies the new package against the historical pilot; current-trunk and broader release-candidate qualification remain open.

## Phase 1 — delivered in the unmerged draft stack

The [Phase 1 plan](2026-08-20-v5-phase1-consumer-defects-plan.md) retains the original defects and implementation sequence. Source corrections and acceptance are complete in PR214:

- **Packed consumer loop:** the corrected tarball installs, its build files match, the container production build passes and synthetic Formik values survive save/reload in the historical Klicker pilot.
- **A1 — CSS delivery:** component-scoped responsive defaults live in the `components` layer. Independent consumer compilation verifies default styles and explicit utility overrides across both themes and four widths; real modal checks corroborate them.
- **A2 / C1 / C5 — modal and dropdown:** pointer entry avoids an incidental close-button ring, keyboard focus remains visible, actionless footers are omitted and separators no longer inherit item sizing.
- **CD #1 / #2 / #5 — links and errors:** dedicated normal/visited link tokens and a legible UZH error colour are implemented, with browser, token and accessibility evidence.
- **A3 — migration guidance:** the visual delta table and modal width cap are documented. The Phase 0 decision dropped CD #3 / #4 font-weight changes.

**CD #12** (`--default-ring-color`) remains in Phase 2 because it changes consumer bare-`ring` utilities alongside the token model. Phase 1 completion does not promise an alpha.6 publication or establish GA acceptance.

## Phase 2 — token model and visual defaults before GA

The October 18 Claude consultation confirmed the following sequence after source and ADR corroboration. The approved [theme/defaults execution plan](2026-10-18-v5-theme-defaults-plan.md) owns implementation packages, stack topology and progress; its [accepted findings](2026-10-18-v5-progress-roadmap-findings.md) retain the review dispositions.

1. **Establish coverage before changing values.** Inventory public families/rungs, freeze the alias mapping from `CONTEXT.md`, and extend the existing theme contract and stories with a dense application reference fixture. Cover palette samples, intended text/fill pairs, forms, status, tabs and a table at desktop/mobile in neutral, UZH and the supported complete synthetic primary-ramp override. Inventory emitted selectors before adding literal story classes, which can generate additional utilities. Existing stories cover some family utilities; current evidence does not establish every rung or alias. Keep the fixture internal to Ladle; no public app-shell API is needed.
2. **Implement the token graph.** Apply B1–B5 and C13 below, retaining deprecated aliases through 5.x. Re-measure owned neutral literals and identify the source check that will detect regressions; computed-token assertions alone cannot inventory class-string literals. Extend existing checks within this scope rather than assuming a new lint dependency is required.
3. **Apply the changed defaults.** Complete the component items below against the token graph and preserve explicit consumer overrides. Remove wrapper `!important` escapes only where the new ownership makes them redundant.
4. **Review the result and migration.** Regenerate pinned VRT baselines once per coherent visual package after its changes settle; inspect every intentional diff. Require alias/computed-style proof, AA for intended text/fill pairs, zero waived serious/critical axe cases, keyboard interactions, public types, RHF minimum/current packed/Next checks and size budgets. Maintain the migration delta table and rename guidance. Compare the touched badge/tooltip/table/tabs source with current shadcn documentation; copied primitives are not updated by dependency bumps.
5. **Qualify the eventual candidate.** Record the exact packed artifact and consumer refs for refreshed acceptance, remove only demonstrated redundant overrides corresponding to changed defaults, and recheck consumer dependency-age policy. Manual screen-reader, Safari and physical-mobile evidence remain separate acceptance rows. UZH dark remains unsupported and outside this matrix.

Coverage is delivered in [PR215](https://github.com/uzh-bf/design-system/pull/215). The token layer is delivered in draft [PR216](https://github.com/uzh-bf/design-system/pull/216), including accepted review corrections. Changed component defaults are delivered in draft [PR217](https://github.com/uzh-bf/design-system/pull/217). Final review corrections preserve JSX accessible names in migration and remove six redundant internal tooltip width overrides. Full hosted runtime source qualification passes. Claude correction findings are dispositioned; main verified the final narrow helper guard/diagnostics without claiming a later clean independent rereview. The candidate matrix separates automated proof from blocked actual-consumer and manual acceptance. The execution plan records exact producing runs and gate states.

### Token and typography scope

- **B1** — interaction-state tokens (`--primary-hover`, `--primary-pressed`, `--primary-container`) derived from the selected theme primary ramp, with button and menu states wired to them. The UZH default uses the published Blue ladder; neutral and complete consumer-owned ramps follow their own tokens under ADR 0003. The breaking one. B1's other half — re-basing the ladder onto mechanical 25% fades — is dropped: the manual publishes the chromatic ladder.
- **B2 + CD #16** — tokenize the owned neutral defaults using a fresh source/packed inventory. The August count of 168 is historical, not an acceptance target. Palette declarations and deliberate test stimuli remain valid literals; add a scoped regression guard to the existing verification where needed.
- **B3 + CD #10** — the colour-family realignment as ruled in Phase 0: four families take the recorded official swatches with `-100` as the selected accent, `darkgreen` and `grey` leave the `uzh-` namespace, and `berry-80` `#d9305f` is replaced by the published Berry shade 4 `#8f0a2e` (CD #6's interpolated step). The August inventory measured 646 affected occurrences, so the work needs a migration table and a codemod alongside the release note.
- **B4 + CD #12** — apply the recorded ring contract consistently to `--ring` and `--default-ring-color`, including consumer primary-ramp overrides.
- **B5 + CD #6 / #14 / #17** — coordinate the recorded status fill/accent/text recipe using official swatches, verify intended pairs including the contrast-driven error treatment, replace the interpolated Berry step and document the non-monotonic ladder intent in `themes.css`. The semantic assignment is a project choice; the manual's swatch table does not mandate it.
- **CD #9 + C11** — retain the ruled application type scale and weights; remove baked-in UI heading margins while `Prose` keeps its rhythm. The additive B6 type-scale export belongs to v5.1.

**Changed defaults, which the GA rule puts here rather than in 5.1.** Each is backed by measured override economics rather than preference — Button 138 overrides on 201 usages, UserNotification 99 on 137, Tooltip 32 on 36. An 89% override rate is a wrong default, and a wrong default cannot be corrected in a minor.

- **Badge default** — implement the settled container tint (blue-20 fill, blue-100 text), retaining solid as an explicit variant.
- **C8 / C9 (partial)** — set a readable `text-sm` tooltip default with tokenized appearance, and a primitive max-width of 20rem constrained to the viewport. Retain explicit wrapper/caller width precedence and verify both layers. The baseline primitive used `text-xs`; Phase 2 uses `text-sm`, bounds both layers to the viewport and removes redundant internal width overrides. Label help already portals. Verify keyboard and portal behaviour inside modals and sticky headers rather than adding another portal.
- **C7** — raise UserNotification default padding and type to the alert treatment; retain tinted fills as ruled in Phase 0.
- **C2 (partial)** — remove the filled hover overlay from the borderless/basic variant, which paints a button-like surface on things consumers use as plain links in 50 files.
- **C6** — `TabsList` defaults to a full-width spanning track instead of `w-fit`, with an explicit caller width utility as the opt-out.
- **C14** — let ordinary table body content wrap by default; explicit `whitespace-nowrap` remains available to consumers.
- **C13** — a `--disabled` token replacing `text-slate-400!`; folds naturally into the B2 tokenization sweep.

The compatible layer was selected on October 17. The October 23 full-Radix requirement now requires pre-GA compatibility dispositions for relevant DayPicker, Resizable Panels, chart and toast migrations. Unrelated validation/build-tool majors are not automatic GA prerequisites. Preserve the RHF 7.59.0/7.90.0 matrix and revisit candidate metadata and advisories at qualification. A focused shadcn comparison does not establish parity across every copied primitive.

## Additional GA API scope — 2026-10-23

The pinned official Radix Button supports `xs`, `icon-xs`, `icon-sm` and
`icon-lg`, absent from our current primitive's size variants. Deliver these in
the pre-GA Radix API package, preserving existing sizes and application geometry.
The [shadcn capability matrix](2026-09-06-v5-shadcn-assessment.md#catalog-inventory-and-compatibility)
owns this gap. These additions extend the current GA scope; they do not reopen
the completed Phase 2 defaults package.

## Phase 3 — unrelated additive API → 5.1

These are historical candidate conveniences. Check each against the accepted
official Radix API before deferring it: required upstream variants belong in GA.
Only additions outside that coverage can remain here.

- **C10** — `Modal size="sm|md|lg|xl|full"` presets on the 520px base, replacing 15+ distinct hand-rolled width overrides in Klicker alone.
- **C2 (non-upstream variants)** — `destructive-outline` and `success` convenience variants; official Button size gaps belong to GA below the Phase 2 source record, not this list.
- **C3** — Accordion trigger size variants against the fixed 52px, keeping the current height as the default.
- **C9 (partial)** — a `fullWidth` prop and a documented horizontal-label layout for form fields.
- **B6** — export the existing type scale without changing current rendering.

## Phase 4 — convergence → 6.0, needs an ADR first

v5 ships 35 legacy wrappers beside 53 `ui/` primitives, and they render visibly different controls: legacy `Switch` is `w-10/12/16` against `ui/switch`'s `w-8`, legacy `Progress` is `h-7` against `ui/progress`'s `h-2`, and `UserNotification` and `ui/alert` are two alert systems with different looks. All 860 Klicker files import the legacy names — which is also where most of the defects in this roadmap live, so consumers are integrating against the layer receiving the least design attention.

This needs a canonical-layer decision per component, wrapper styling aligned to the primitive underneath, and deprecation guidance with codemods. It is a package with an ADR, not a slice.

## Constraints that shape every phase

- **Visual churn batches.** Phase 1 had 23 container-pinned snapshots; Phase 2 extends the set to 29 behind a blocking CI gate, regenerated only inside Docker via `packages/design-system/scripts/visual-regression.sh`. Phase 2 token/default work needs intentional diff review and regeneration once per coherent visual package. The font-weight change was dropped. Local results and hosted checks remain separate evidence.
- **The a11y inventory is zero-waiver.** `EXACT_SERIOUS_CRITICAL_INVENTORY = []`, enforced by both the sharded `a11y` job and the `a11y-protocol` job. Any colour change re-runs it.
- **Report line numbers are historical.** The CD review measured `53d12495d`; merged `origin/v5` is `80d6f229c`, and the corrected draft source is `b8d607280`. Verify source claims against the applicable ref rather than the review's old lines.
- **Consumer workarounds provide acceptance cases.** The historical Klicker pilot retains width/density overrides. Remove an override when the corresponding changed default demonstrably replaces it; application-specific layout constraints may remain. Additive modal size presets belong to v5.1 and do not block Phase 2.
- **Theme ownership is settled.** [ADR 0003](../docs/adr/0003-uzh-primary-ramp-override-boundary.md) assigns full approved primary-ramp overrides to consumers; [ADR 0004](../docs/adr/0004-themeprovider-root-sync.md) fixes document-root placement. The generic contract and synthetic fixture already exist. Any actual branded values need approval in the consumer candidate that uses them; no DS-owned branded export is required for base UZH GA.
- **Existing worktree:** `trees/rs-v5-uzh-alignment`, currently on `rs/v5-composition-proof`, based on qualified quality head `059844953`. Preserve the existing stack and worktree. Future implementation plans resolve their branch/base from live state; this update does not alter topology.

## October 24 sequence

The [GA roadmap current index](2026-08-10-v5-ga-readiness-roadmap.md#next-implementation-packages)
owns ordering after completed RHF and GBL qualification. The
[catalog planning package](2026-10-23-v5-catalog-compatibility-plan.md) maps the
pinned public scope before further source/dependency changes. Prioritize small
component compatibility and the Recharts peer contract, then remaining shared
API deltas, auxiliaries and messaging compositions. Maintain official-source
traceability and both supported themes in every package. Final integrated
consumer and manual accessibility/browser evidence remain GA gates.

## October 18 evidence and remaining gates

The input layer corrects natural modal navigation, pending twelve-hour periods,
controlled resets and date invariance after calendar browsing. The field layer
corrects disabled transitions and native form submission, actual multi-selection
semantics and transformed FormField output. Both supported RHF versions have
passing hosted packed-consumer jobs. Complete independent field review accepted
the corrected source; its current-head hosted CI also passes.

Phase 1 preserves the existing conditional modal footer, isolated Dropdown
separator classes, close-button keyboard focus, link tokens, legible error state
and visual migration table. The integrated source passes 90 browser contracts,
public types, lint, formatting and the packed token/CSS checks. All 23 pinned
visual comparisons pass. PR214 and eleven inspected/rendered screenshots are
published. [Hosted CI at b8d607280](https://github.com/uzh-bf/design-system/actions/runs/39157156790) passes behavioral, both RHF packed-consumer, types, lint, format, visual, all four accessibility shards and the release build. Subsequent documentation-only edits reuse this source evidence; their hosted checks are recorded separately in [PR214](https://github.com/uzh-bf/design-system/pull/214).
The corrected packed candidate passes the real Klicker pilot build and synthetic
application flows, with desktop/mobile captures in PR214. Compact app navigation,
editor-toolbar layout and build translation/page-size warnings remain consumer
follow-ups. Broader release-candidate acceptance remains a GA gate. No target
merge, release or deployment occurred.

The brand posture is a project design decision. It is not evidence of an
institution-wide exemption or institutional approval. UZH dark CSS remains
unsupported and unqualified; retained CSS does not establish accessibility.
Manual screen-reader, Safari and physical-mobile qualification remain open.
