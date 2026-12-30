# Remediate v5 tooling and qualify native Recharts resizing

## Approved outcome

Deliver one reviewed draft against v5 (base e8208e375) with compatible advisory remediation and evidence for Recharts 3.11.3. The December 21 request authorizes implementation, focused verification and a draft. Main owns the branch, packaging, tests and delivery. No merge, release, deployment, consumer writes, dependency patches, new age exceptions or public API changes. See ADRs 0002, 0007, 0008 and 0010.

## Execution

1. Reconcile the nine frozen graphs with public npm advisories. Use the existing pnpm 12.12.1 manager and a task-only verification container. Start with Vite 6.4.6, cross-spawn 6.0.10 and 7.1.2, semver 5.7.3 / 6.3.2 / 7.8.6, fast-uri 3.1.9, postcss-selector-parser 6.1.6, terser 5.51.4 and decode-uri-component 0.5.1. Update Tailwind adapters and fixture Tailwind to 4.3.5 to remove the old Oxide tar edge. Use Next 16.4.6 with matching env/SWC and PostCSS 8.5.34 in the isolated fixtures. Preserve public peer floors. Inspect glob and minimatch parents and record residuals where no safe same-major path exists.
2. Retire mature exceptions in all four pnpm configs and the fresh npm harness. Adapt existing policy checks to reject any exception and retain strict 20,160-minute resolution, frozen, missing-date, build permission and transitive controls. Regenerate locks using pnpm and the built package. Check all introduced pairs for age, deprecations and advisories.
3. Update only development, consumer fixture and CI matrix Recharts references. Compare the original 3.10.1 and minimum 3.8.0 with 3.11.3 in the actual packed Next chart. First useful proof is a keyboard tooltip after shrinking to 390 px measured across 90 frames. Preserve all existing lower-bound assertions, test settled geometry on the new endpoint, and report any remaining peer limitations. Keep RHF minimum and current cells, root isolation, Formik and Radix contracts.
4. Run native policy and guard tests, root frozen install, build, types, lint, formatting, size and import checks. Run packed npm/pnpm and Next matrices with both bundlers, focused Opengrep and the hosted suite. Capture synthetic evidence if visible chart behavior changes. Compare package contents and resolve any regression before claiming success.
5. Inspect the exact diff, obtain independent plan and integrated risk review, commit and push normally. Deliver a draft and verify CI and feedback. Report unresolved findings with affected paths and rationale. Stop and verify the task container.

## Recovery and terminal

Diagnose failures from the producing job. Retry only evidenced infrastructure failures. Keep passing evidence where inputs match. Revert an incompatible candidate in the working copy and continue independent fixes. A major upgrade, new waiver, weakened test, peer change or consumer action requires a separate decision. Stop at a verified draft with reproducible evidence and disclosed residuals, or a concrete external blocker.

## Progress

- December 30 — Source and local verification complete through `c00ad42ce`. Exact-head review and hosted checks remain on the draft. See [results and outstanding risks](#december-30-results).

- Baseline on December 21: 47 distinct advisory URLs in nine locks. The previous Recharts 3.10.1 keyboard reproduction settled at 561 px document width in a 390 px viewport. The earlier alpha release is complete.

### December 30 update

The December 30 request to reassess progress, update the roadmap and proceed continues [draft #246](https://github.com/uzh-bf/design-system/pull/246) on `rs/v5-tooling-and-chart-fixes`. This is an executable batch through verified draft delivery. The last reviewed head `5e6387e44` passed [CI](https://github.com/uzh-bf/design-system/actions/runs/50771052020) and [Build](https://github.com/uzh-bf/design-system/actions/runs/50771052003). Its 1,440 registry pairs now match five distinct npm advisories, including es-toolkit 1.52.0 in all nine locks. Both tested Recharts versions allow 1.54.0. Applications own their chart runtime and lockfile under ADR0007.

Keep the same v5 target and full review process. The first useful proof is a clean fixture audit after changing only es-toolkit. Follow with the compatible root-only Ladle parser update. Main owns each step. Stop at a reviewed and verified draft or record any blocker. No new public contract, age exception, consumer edit, merge, release or deployment. Assess the two tool majors in isolation and reserve adoption for a separate decision.

#### Verification and sequence

- **Chart dependency.** Regenerate the root lock and eight fixture locks with pnpm 12.12.1 under the existing 20,160-minute policy. Stage exact RHF and Recharts endpoints using the repository scripts. Prefer targeted lock updates. Use scoped workspace pins only if needed. Require only the es-toolkit change in this step and verify all nine input and output hashes.
- **Story parser.** Resolve hast-util-raw 9.2.2 inside rehype-raw's existing range. Its native dependency accepts parse5 8.1.1. Reject unrelated changes and out-of-range overrides. Verify registry dates, integrity and npm advisory matches across every lock. Rebuild Ladle and check the rendered stories, accessibility inventory and visual comparison in CI.
- **Integration.** Reuse the existing tests for frozen installs, policy enforcement, dependency identity, package boundaries and keyboard geometry. No new test code is needed for these lock changes. Run the existing root checks, all three packed and Next jobs, compare installed package files and retain the original supported minimums. Stage and build serially. Revert only incompatible scratch candidates and record residuals.
- **Roadmap and delivery.** Reconcile the [GA roadmap](2026-08-10-v5-ga-readiness-roadmap.md), [UZH roadmap](2026-08-19-v5-uzh-alignment-roadmap.md) and [Radix matrix](2026-10-23-v5-radix-capability-matrix.md) with dated release, draft, upstream and consumer evidence. Keep the December 21 audit as historical. Verify changes with independent review and exact-head CI, then recheck feedback before reporting.

#### Tool migration evaluation

Isolate each major in a disposable copy and compare both together. For Syncpack 15.5.0, check config loading, package scope, mismatches and positive and negative controls. For vite-plugin-dts 5.1.2, preserve both declaration output paths, all three entry points and the existing extractor version. Compare the emitted files, packed manifest, peers, and the combined dependency graph. Do not carry an experiment into the frozen locks.

### December 30 results

The [dependency draft](https://github.com/uzh-bf/design-system/pull/246) now includes the compatible lock corrections through `c00ad42ce`. The first registry response listed five distinct matches on the incoming draft. A later response included the [minimatch 11 advisory](https://github.com/advisories/GHSA-p9q2-3w37-w9wr) published December 30. We used **one npm bulk response** covering all three graphs for the comparison below. Counts are distinct advisory URLs across the nine frozen locks. They measure version matches, not application exploitability.

| Revision | Distinct registry pairs | Distinct advisory URLs | Fixture locks with matches |
| --- | ---: | ---: | ---: |
| v5 `e8208e375` | 1,476 | 61 | 8 |
| Incoming draft `5e6387e44` | 1,440 | 6 | 8 |
| Corrected draft `c00ad42ce` | 1,441 | 4 | 0 |

The nine original lock hashes matched the recorded inputs. pnpm changed only es-toolkit 1.52.0 to [1.54.0](https://registry.npmjs.org/es-toolkit/1.54.0) in the first step. Both Recharts endpoints resolve it through their declared range. Ladle's rehype-raw accepts [hast-util-raw 9.2.2](https://registry.npmjs.org/hast-util-raw/9.2.2), which selects parse5 8.1.1 and entities 9.0.0 in the root. These updates remove the [es-toolkit](https://github.com/advisories/GHSA-mc5p-3gj7-h877) and [parse5](https://github.com/advisories/GHSA-wp8c-jm64-5g84) findings. All four added pairs passed age, deprecation and integrity checks. The eight fixture installs matched all 305 files of the previous package. The rebuilt archive is byte-identical. No consumer lock has been changed outside this repository.

**Remaining root matches**

- [Minimatch 9](https://github.com/advisories/GHSA-g3hv-75wg-m249) has [two moderate matches](https://github.com/advisories/GHSA-c859-jr93-m5j4). Its two parents require the tool migrations below.
- Minimatch 11.0.10 through typescript-eslint has one moderate match. The first fixed version 11.0.25 was published December 25 at 21:29 UTC. Recheck availability and the full graph on January 8, 2027 after 21:30 UTC.
- [Koa 2.16.4](https://github.com/advisories/GHSA-hmmp-q352-cg4j) through Ladle 5.1.1 has one low match. Ladle requests `^2.15.4`. Wait for a compatible upstream fix or review a Ladle migration separately.

**Migration trial and decision**

Tested both tools individually and together in isolated copies of the draft using Node 24.22.1 and pnpm 12.12.1. The combined install removed minimatch 9. All 22 new registry pairs matched the cutoff and integrity checks and had no advisory matches. These trials did not change the committed manifests.

- Syncpack 15.5.0 rejected the v13 `dependencyTypes` and `filter` settings. Remove both and account for [workspace YAML overrides in v15](https://syncpack.dev/guide/migrate-v15/). A trial ignoring those new YAML inputs preserved the prior manifest scope. The [new lint command](https://syncpack.dev/guide/migrate-v14/) caught seeded local and external mismatches. It reported 27 existing differences. The eight additional v13 reports were valid `workspace:*` links. Preserve those links and intentional peer ranges. Do not run bulk fixes.
- vite-plugin-dts 5.1.2 with the previously resolved API Extractor 7.52.8 declared explicitly, `outDirs` and `bundleTypes` produced byte-identical declarations in both output directories and passed type checks. Only the packed manifest's development dependencies changed. Repeat the three consumer cells before adopting this change.
- Recommend a separate tooling migration with both parents, native binary checks on supported platforms and the established build, package and CI gates. Keep the existing majors in this draft.

Frozen installs, the four policy suites, 27 guard tests, root build, types, lint, formatting, all size and import checks, 1,040 theme assertions, Ladle build, 226 interaction cases, all three packed configurations and 108 Next browser cases passed locally. The fresh npm check validated 242 records. The [GA roadmap](2026-08-10-v5-ga-readiness-roadmap.md#next-implementation-packages) owns the remaining sequence. Verify final review and hosted checks on the published draft head.

## Slice acceptance and ownership

Main executes these dependent slices from e8208e375 in a Node 24.22.1 Bookworm Docker container with read-only source and a separate writable staging copy. Use pnpm 12.12.1 and the repository Playwright browser. The existing release archive and October reproduction are references only.

- Graph and policy (steps 1–2). Update the root workspace, design-system manifest and the three workspaces below `packages/design-system/tests/rsc` (next-consumer and packed-consumers/consumers/{root-only,dedicated}). Include pnpm-workspace.yaml and pnpm-lock*.yaml in each. Verify all nine lock hashes against the input inventory, deduplicate npm advisory URLs across version matches and compare the resolved output to the baseline. Extend .github/scripts/verify-pnpm-policy.mjs and the packed npm verification script and guard tests. Require real fresh and frozen controls, valid dates and zero age bypasses. Record remaining advisories that require migration.
- Charts (step 3) uses the same graphs. Update the current endpoint in .github/workflows/main.yml, the manifests and existing packed runner and guard. Extend next-consumer/tests/chart.spec.ts using the existing chart-leaf. Hold keyboard focus, trigger ArrowRight, resize and check the settled active tooltip and document width under both Next bundlers. Keep the original 3.8.0 test and record separate settled lower-bound and 3.10.1 controls including failures. A current-endpoint failure blocks qualification.
- Delivery (steps 4–5) requires the two slices. Use native checks on changed paths, Opengrep on edited scripts, no prose tests. Verify the packed and Next harnesses on the three declared cells. One integrated review covers the exact committed diff and risks to installation, CSS, public peers, and browser behavior. Use the GitHub evidence observer on the draft's CI and Build workflows. Verify new findings and run a quiet feedback check after green. Stop at successful checks and resolved actionable feedback, or identify the precise blocker. Human review and merge remain separate.

The independent plan critique requested explicit paths, owners, stop conditions and environment. These checks address those gaps. The recorded approval already covers this batch.

### Initial candidate verification, December 21

The nine locks now contain 1,457 distinct registry pairs. All 55 additions matched registry integrity, had valid publication dates at least fourteen days old and were nondeprecated. The same npm bulk query and semver range check found 47 distinct advisory URLs on the base and four on the candidate. All eight fixture locks returned zero matches. Six root matches remain across glob 10.5.0 and minimatch 9.0.9 / 10.2.6. Current same-major releases cannot clear their affected ranges. Review parent tooling including rimraf, sucrase, syncpack and typescript-eslint before a major migration.

The root and fixture PostCSS adapters now resolve to 4.3.5 and no longer bring in tar through Oxide. The fixtures use PostCSS 8.5.34 directly. Next 16.4.6 keeps its own exact PostCSS 8.5.23, which passed the date and advisory checks. npm reports six bundled WASM dependencies without download URLs. The guard verifies the declaring registry parent and checks each child's own publication time.

The local frozen install, four workspace policy checks, 27 guard tests, build, check, lint, format, size and import checks and 1,040 theme assertions passed. The packed matrix passed all three cells, including fresh npm with 246 registry records. Both Next bundlers passed all 108 browser cases. The 3.11.3 keyboard tooltip ended at 385 px in a 390 px viewport after 90 frames. Both 3.8.0 and 3.10.1 still reached 561 px. Applications own this upgrade. The additional bounds assertion applies to the fixed endpoint and the lower-bound test records geometry while retaining its existing assertions.

The final documentation repack changed only MIGRATION.md relative to the tested package. All 305 files matched in each of eight fresh frozen installations. Compared to the original branch, the compiled CSS, development manifest and migration guide changed. No emitted JavaScript or declaration changed. Integrated review, hosted checks and draft feedback follow on the PR.

An isolated replay of the base Next fixture at Tailwind 4.1.11 with the initial candidate archive also passed its frozen install, full installed-file comparison, production build and all 17 original Chromium cases. This is a separate lower-bound compatibility observation. It does not clear the settled overflow on the older Recharts runtime.

## Radix and tooling follow-up — December 21

The maintainer requested the coordinated upgrades and a fresh shadcn check on the existing draft, starting from 60fe753c4. Main retains ownership and the original draft-only limits. Use stable, nondeprecated releases at least 14 days old at resolution. Keep the public runtime contract, lower-bound matrix, Radix-only scope, existing pnpm manager and released application versions.

1. Compare the upstream Radix tree, including blocks, examples and the UI manifest, with the pinned October tree. Record CLI, runtime, and recipe changes in the existing capability matrix. Upgrade the 27 direct Radix packages and align existing internal overrides across the four pnpm workspaces. Require a single resolved version per Radix package, exact installed identities and successful keyboard, overlay, RTL, ref and form contracts.
2. Move typescript-eslint to 8.74.0 and Sucrase to 3.35.1. Remove the obsolete glob path from the four header/tag purge scripts by using Node’s native directory removal for the existing package-local dist path with retry support. Verify only in isolated staging, including absent directories and stale output. Retain Syncpack and the declaration plugin if no compatible same-major version removes their minimatch edge. Keep unrelated upgrades and major migrations separate.
3. Regenerate nine lockfiles from native tooling and the new package. Recheck registry integrity, dates, fresh npm and advisory deltas. Reuse the preceding checks and review process on the new candidate, including all three matrix cells, rendered browser evidence if behavior changes, and the independent final review. Do not relax gates to address failures. Report any remaining parent migration instead of introducing a major override. Stop at a verified draft with current shadcn findings and exact residuals.

The [capability matrix](2026-10-23-v5-radix-capability-matrix.md) owns the comparison. Use `gh api` to compare names and Git object IDs under `apps/v4/registry/bases/radix` at October revision 3d98900 and the current upstream revision. Check the UI entries separately. Parse every lock document for conflicting Radix versions and run the existing installed-dependency guard on each packed fixture. Check actual module resolution across shared primitives.

The only purge targets are the existing `build:purge` scripts in packages/header-react, packages/header-custom-element, packages/tag-react and packages/tag-custom-element. Run each twice in disposable staging, verify stale output disappears and a sibling sentinel survives, and rebuild. Verify bounded native retry options.

Rerun frozen installation, policy, build, types, lint, formatting, theme, size, import, Ladle interaction and browser checks. Run both verify.sh harnesses on current, RHF minimum and Recharts minimum, including fresh npm and both Next bundlers. Recheck all lockfile hashes, new package ages and integrity, advisory matches and independent review before completing draft verification. If incompatible, restore the affected candidate in staging, isolate the blocker and continue independent changes.

### Verification after Radix alignment

The new lockfiles contain 1,440 distinct registry pairs. All 118 additions since the v5 base met the fourteen-day rule and matched registry integrity. None were deprecated. Each lock resolves one version of every Radix package. Traversing the actual installed dependencies from the design system through cmdk and vaul confirmed one module instance per Radix package in the workspace and each of eight frozen fixtures.

Sucrase 3.35.1, typescript-eslint 8.74.0 and the four native Node purge commands removed the affected glob and minimatch 10 paths. The purge checks preserved sibling files and passed on rerun. Two moderate advisories remain on minimatch 9.0.9 in root development tools, down from 47 distinct advisories across the base. Syncpack 13.0.4 and vite-plugin-dts 4.5.4 through @vue/language-core 2.2.0 retain that dependency. Evaluate their major upgrades separately. All eight fixture locks had zero matches.

Build, types, lint, formatting, size and import checks passed, along with four policy suites, 27 guard tests, 1,040 theme assertions, 226 Ladle interaction cases and 108 Next browser cases. The three packed consumer cells passed, including the fresh npm check of 242 registry records. All eight frozen installations matched the 305 files in the new archive. Only the package manifest changed in the archive since the initial candidate. Exports and peer ranges stayed intact.
