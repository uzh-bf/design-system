# Migrate the v5 build tools and prepare the next alpha

## Approval summary

The December 30 request to proceed covers the Syncpack and declaration migrations, their verification and preparation of the next scripted v5 alpha. The [dependency trial](https://github.com/uzh-bf/design-system/pull/246) identified two parents of minimatch 9 in the reviewed graph. Move both together. Keep the public package, peers, emitted code, declarations, styling, Formik and isolated React Hook Form exports unchanged. Do not rewrite other workspace versions to satisfy the new linter.

The intended integration includes [the dependency refresh](https://github.com/uzh-bf/design-system/pull/246) and [the picker fix](https://github.com/uzh-bf/design-system/pull/247). GitHub requires a ready transition and automatically deletes merged head branches. Those steps need named authority. Keep each reviewed head intact until its own gates are met. During any hold, qualify the tool changes independently and test the exact combined files in a disposable directory. A local projection does not land either draft.

The terminal is a reviewed migration draft against v5, the results of the integrated checks and an unpublished scripted candidate for testing. No new draft merger, promotion to main, tag push, publication, deployment, dependency waiver or consumer change is included. The [previous alpha record](2026-10-28-v5-alpha-release-plan.md#progress) is historical evidence.

## Execution details

Main owns this full-path executable batch, branch `rs/v5-tooling-migration`. The starting target is `v5@e8208e375`. Use the committed source and current PR state for final assembly. Recheck base, reviewed commit, workflow results and feedback before any approved landing. Use an exact-head squash on v5, check the landed file tree and both producing workflows, and recheck the second draft against the new target. Leave local worktrees in place. Never bypass review or force an update.

### Verification portfolio

No new permanent tests are needed. Use existing checks and focused controls for these independent risks.

| Risk | Test obligation | Primary check |
| --- | --- | --- |
| Syncpack stops inspecting intended manifests or modifies unrelated versions | None | Compare the installed CLIs on the workspace, exercise known matching and mismatching synthetic packages and inspect dry-run output. Check the platform binaries and package scope. |
| Type generation drops an entry point or changes imports | None | Compare the three declaration bundles in both dist and types to the corresponding baseline. Check the packed files and consumer imports. |
| An install chooses an immature transitive dependency or a vulnerable parent | None | Verify nine lock hashes, registry times and integrity of additions, all policy suites, frozen installs and a single comparable npm advisory response. |
| A tested peer path regresses | None | Run both existing verify.sh scripts at the supported current and minimum RHF and Recharts endpoints, including fresh npm, SSR and both Next bundlers. Keep the settled keyboard test for the corrected chart endpoint. |
| Release metadata drifts from actual commits | None | Verify the release script, version identity, previous changelog bytes, links, package files, peer manifest and unchanged public exports. |

### Work sequence

1. **Dependency migration.** Set the root package to Syncpack 15.5.0, the newest eligible 15.x on December 30. Remove the obsolete filter and dependencyTypes options in .syncpackrc.js. Preserve manifest precedence and explicitly separate the new workspace YAML input from package linting. Check [v14](https://syncpack.dev/guide/migrate-v14/) and [v15](https://syncpack.dev/guide/migrate-v15/) changes. Use `lint` for dependency differences and `format --check` for formatting. Do not auto-fix mismatches.
2. **Declaration migration.** In packages/design-system, use vite-plugin-dts 5.1.2 with the already resolved API Extractor 7.52.8 declared explicitly. Use `outDirs` and `bundleTypes` in vite.config.ts. Preserve Vite 6, the existing tsconfig and the Ladle condition. Treat both upgrades as one graph change in the implementation commit. Use pnpm 12.12.1 to generate the root lock. Remove only orphaned workspace overrides. Refresh local archive integrity in the eight fixture locks if needed, with no unrelated dependency movement.
3. **Verification and delivery.** Use Node 24 and repository tooling in disposable container staging, Git and gh on the host. Run build, types, lint, format, size and import checks, themes, Ladle, packed and Next matrices. Compare the standalone and intended combined graphs. Inspect changes before each commit. Record limitations and next actions in the GA roadmap. Finish independent review, ordinary push, draft and hosted checks. Keep one CI observer and stop the exact test runtime.
4. **Unpublished preparation.** Check the npm and GitHub Packages metadata and the remote tags first. Require alpha.7 on both alpha channels and no alpha.8 version or tag. Use the pinned standard-version 9.5.0 script with unchanged .versionrc.js, explicit 5.0.0-alpha.8 and disabled automatic tag and commit in an isolated host checkout. Compare against the actual published `v5.0.0-alpha.7` tag at `b9ffd3b11`. Its metadata landed by squash. Preserve all existing tag refs, existing history and the generated notes verbatim. Only the design-system package version, changelog and corresponding migration instructions change for the candidate. Rebuild and pack, inspect the archive and run the applicable consumers. Record any provisional release inputs and regenerate after a change in landed history. Keep release files out of the tooling PR.

Use the existing controls for ADRs 0001, 0002, 0007, 0008 and 0010. The trial retained the former declaration output and detected the expected synthetic mismatches. Koa 2 and minimatch 11 still need independent compatible fixes. Stop on unexpected graph changes, new action authority, a conflicting registry version or public API drift. Diagnose a failure against the producing log and correct only verified in-scope causes. Retry an infrastructure failure once with evidence. Reuse unchanged measurements.

## Progress

- December 30 — The two prerequisite drafts passed their original reviews, workflow checks and fresh exact-head checks at `991a58b23` and `90a0100aa`. The first useful proof is removing the two minimatch 9 paths in the combined candidate with unchanged declaration bytes. Until the prerequisite branches land, distinguish each independent draft from that local candidate. A release is outside this batch.
