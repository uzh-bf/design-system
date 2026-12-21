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

- Baseline on December 21: 47 distinct advisory URLs in nine locks. The previous Recharts 3.10.1 keyboard reproduction settled at 561 px document width in a 390 px viewport. The earlier alpha release is complete.

## Slice acceptance and ownership

Main executes these dependent slices from e8208e375 in a Node 24.22.1 Bookworm Docker container with read-only source and a separate writable staging copy. Use pnpm 12.12.1 and the repository Playwright browser. The existing release archive and October reproduction are references only.

- Graph and policy (steps 1–2). Update the root workspace, design-system manifest and the three workspaces below `packages/design-system/tests/rsc` (next-consumer and packed-consumers/consumers/{root-only,dedicated}). Include pnpm-workspace.yaml and pnpm-lock*.yaml in each. Verify all nine lock hashes against the input inventory, deduplicate npm advisory URLs across version matches and compare the resolved output to the baseline. Extend .github/scripts/verify-pnpm-policy.mjs and the packed npm verification script and guard tests. Require real fresh and frozen controls, valid dates and zero age bypasses. Record remaining advisories that require migration.
- Charts (step 3) uses the same graphs. Update the current endpoint in .github/workflows/main.yml, the manifests and existing packed runner and guard. Extend next-consumer/tests/chart.spec.ts using the existing chart-leaf. Hold keyboard focus, trigger ArrowRight, resize and check the settled active tooltip and document width under both Next bundlers. Keep the original 3.8.0 test and record separate settled lower-bound and 3.10.1 controls including failures. A current-endpoint failure blocks qualification.
- Delivery (steps 4–5) requires the two slices. Use native checks on changed paths, Opengrep on edited scripts, no prose tests. Verify the packed and Next harnesses on the three declared cells. One integrated review covers the exact committed diff and risks to installation, CSS, public peers, and browser behavior. Use the GitHub evidence observer on the draft's CI and Build workflows. Verify new findings and run a quiet feedback check after green. Stop at successful checks and resolved actionable feedback, or identify the precise blocker. Human review and merge remain separate.

The independent plan critique requested explicit paths, owners, stop conditions and environment. These checks address those gaps. The recorded approval already covers this batch.

### Local verification, December 21

The nine locks now contain 1,457 distinct registry pairs. All 55 additions matched registry integrity, had valid publication dates at least fourteen days old and were nondeprecated. The same npm bulk query and semver range check found 47 distinct advisory URLs on the base and four on the candidate. All eight fixture locks returned zero matches. Six root matches remain across glob 10.5.0 and minimatch 9.0.9 / 10.2.6. Current same-major releases cannot clear their affected ranges. Review parent tooling including rimraf, sucrase, syncpack and typescript-eslint before a major migration.

The root and fixture PostCSS adapters now resolve to 4.3.5 and no longer bring in tar through Oxide. The fixtures use PostCSS 8.5.34 directly. Next 16.4.6 keeps its own exact PostCSS 8.5.23, which passed the date and advisory checks. npm reports six bundled WASM dependencies without download URLs. The guard verifies the declaring registry parent and checks each child's own publication time.

The local frozen install, four workspace policy checks, 27 guard tests, build, check, lint, format, size and import checks and 1,040 theme assertions passed. The packed matrix passed all three cells, including fresh npm with 246 registry records. Both Next bundlers passed all 108 browser cases. The 3.11.3 keyboard tooltip ended at 385 px in a 390 px viewport after 90 frames. Both 3.8.0 and 3.10.1 still reached 561 px. Applications own this upgrade. The additional bounds assertion applies to the fixed endpoint and the lower-bound test records geometry while retaining its existing assertions.

The final documentation repack changed only MIGRATION.md relative to the tested package. All 305 files matched in each of eight fresh frozen installations. Compared to the original branch, the compiled CSS, development manifest and migration guide changed. No emitted JavaScript or declaration changed. Integrated review, hosted checks and draft feedback follow on the PR.

An isolated replay of the base Next fixture at Tailwind 4.1.11 with the final archive also passed its frozen install, full installed-file comparison, production build and all 17 original Chromium cases. This is a separate lower-bound compatibility observation. It does not clear the settled overflow on the older Recharts runtime.
