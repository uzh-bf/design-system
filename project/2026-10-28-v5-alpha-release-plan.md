# Investigate v5 acceptance gaps and publish a scripted alpha

## Approval summary

Publish `@uzh-bf/design-system@5.0.0-alpha.7` so applications can test the development source landed on `v5@3d4145f0690b3228fe7529cd46721617c2f11687`. The human directly requested the investigations followed by a new v5 alpha. This executable batch covers a native Recharts resize investigation, current dependency/advisory and release-age evidence, a factual reconciliation of the existing GA roadmap, minimal release metadata, exact package qualification, the ordinary release-branch push and version-tag publication through the existing workflow.

Keep component implementation, ergonomic props, Radix backend, public peer ranges, Formik support and isolated RHF entry unchanged. No dependency patch, fork, overlay, workaround, new age exception, assertion weakening or broad upgrade is included. Unfixed native chart behavior, manual accessibility/browser/device acceptance and current real-consumer acceptance remain GA gates, not a claim of alpha qualification. Do not merge or change Klicker/GBL, promote v5 to main or deploy an application.

Use exact tag `v5.0.0-alpha.7` at the reviewed release commit derived from landed v5. Pushing the tag triggers existing `main.yml` CI, then public npm and GitHub Packages publication to `alpha`. Stable `latest` must stay `4.1.8`. Do not move or replace an existing tag/version. A release task branch and draft metadata PR preserve traceability without an unapproved merge or push into v5. The new alpha itself is intentionally younger than fourteen days; this does not waive any consumer's installation policy. Record exact registry/tarball identity for its later explicit consumer acceptance.

Terminal: investigations persisted, release checks green, both workflow registry steps successful, version/alpha mapping and preserved existing latest mapping verified separately in npm and GitHub Packages, npm integrity/provenance/exports/declarations verified, and downloaded package files match the qualified extracted-file manifest. GitHub provenance is not claimed because only npm requests it. If a release prerequisite or publication fails, diagnose within scope, preserve immutable refs and finish independent work; do not bypass gates, alter publisher configuration or assume a retry is safe after partial publication.

## Execution details

### Context and authority

Repository: `uzh-bf/design-system`. Worktree: `/Users/rschlae/Git/df/design-system/trees/rs-v5-uzh-alignment`. Branch: `rs/v5-alpha-release`, based on live `origin/v5@3d4145f06`. Root outcome: provide a registry-backed v5 alpha for later application tests. First useful acceptance: confirm native issue status and unchanged package contracts, then exact version/tag mapping before any publication. Existing twenty landed-target checks pass; source reviews and runtime evidence apply only to their recorded unchanged inputs.

Authority: direct latest human instruction, “agreed so do these investigations. then release a new v5 alpha so we can test it in e.g. klicker”. Ordinary source delivery, finite verification and quiet task-scoped follow-up are covered. Creating/pushing the exact version tag and publishing the alpha are named release effects. No source branch merge, ready conversion, protected/default push, human-review request, external message, publisher/configuration change or destructive cleanup is included.

### Delegation Map

| Outcome                                             | Owner                      | Dependency                       | Acceptance                                                                                  |
| --------------------------------------------------- | -------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------- |
| Map retained chart reproduction                     | read-only explorer         | none                             | exact source/receipt/command references                                                     |
| Current native chart behavior and upstream evidence | main                       | reproduction mapping             | settled browser measurements and official release/source readback                           |
| Nine-lock advisory and age evidence                 | main                       | current source                   | dated lock hashes, full metadata coverage and match classification                          |
| Plan critique                                       | independent planner        | frozen plan                      | findings dispositioned before implementation                                                |
| Release metadata and publisher-equivalent artifact  | main                       | investigations                   | Node24/pnpm12 frozen build, exact file manifest, focused checks                             |
| Independent release review                          | independent final reviewer | frozen candidate and proof       | complete consequential publication review                                                   |
| Tag, workflows and both-registry acceptance         | main                       | review and release prerequisites | immutable exact tag, passing producing runs, registry readbacks and package-file comparison |

### Ownership and sequence

Main owns release decisions, advisory/public registry evidence, metadata, commits, publication and final acceptance. A single read-only explorer maps the existing Recharts reproduction; it has no writer/runtime/forge authority. Independent planner reviews this complete plan once. Reuse the prior failed exact-Opus route without probing again unless relevant recovery evidence appears; configured routing continuity owns review alternatives.

1. Investigate native chart and dependency gates. Use existing reproduction evidence and the smallest fresh browser experiment against landed-equivalent source; consult official upstream source/releases. Enumerate all nine frozen lock graphs, publication dates and current public advisory matches. Record native-only findings and exact mature-fix dates; do not install young fixes or claim manual/real-consumer acceptance. Persist sanitized investigation summaries in this plan/current roadmap and complete receipts under `project/_local/reviews/2026-10-28-alpha-*`. Record all nine paths/hashes, audit time and publication-date coverage; classify shipped, tooling and fixture findings. Known parser/URI tooling findings and native chart/manual acceptance remain documented GA gates for this test alpha. Missing/invalid dates, unapproved age violations, new consequential advisories or an unknown shipped advisory block publication until dispositioned; alpha intent grants no risk waiver.
2. Prepare a release candidate. Run the repository-pinned `standard-version@9.5.0` with unchanged `.versionrc.js`, explicit `--release-as 5.0.0-alpha.7` and only automatic commit/tag phases skipped. Git-dependent release metadata runs on the host; installs/builds/tests remain in the container. A temporary host Git clone exposes the last actually published `v5.0.0-alpha.5` tag so the script generates cumulative release notes, rather than treating the unpublished alpha.6 tag as the comparison baseline. Preserve every original ref/tag. Copy the generated package manifest and complete changelog verbatim; do not manually rewrite generator output. Intended tracked paths: this plan, `packages/design-system/package.json`, root `CHANGELOG.md`, `packages/design-system/MIGRATION.md` and only current status/next-step wording in the existing GA roadmap. Component source and all nine lock graphs remain unchanged.
3. Qualify and publish. Build/pack in the exact existing read-only-source task container using publisher-equivalent Node24/pnpm12, recording actual versions, archive hashes and complete extracted-file manifests, compare every package file to the landed baseline with only version and intended migration-note differences, run focused release metadata/format/policy/size and packed-consumer verification. Reuse unchanged source/browser matrices explicitly. Commit, review exact candidate, ordinary-push release branch and create draft metadata PR against v5. Hold exact candidate; create/push immutable alpha.7 tag only after its publication preconditions. The tag workflow runs the full required CI before either registry publication. Read producing logs and registry output. For each registry independently verify version availability, alpha mapping, preserved previous latest mapping, integrity and downloaded artifact. Verify npm provenance subject ties to exact tag commit and workflow. Compare extracted package files with the candidate manifest; do not confuse compressed tarball identity with file-content identity. Record any unavailable GitHub Packages read capability as incomplete acceptance. Update the existing draft description with release evidence.

### Verification portfolio

- Wrong version/tag or stable dist-tag overwrite: existing release guard plus explicit standard-version dry-run, manifest/tag check and before/after public dist-tag readback. No new test.
- Component/peer/API/package drift: complete archive file comparison, exact manifest and exports/declarations checks, existing packed pnpm/npm/SSR consumer harness and unchanged-tree review reuse. No new test.
- Native responsive defect masked by early assertion: fresh ephemeral settled-layout browser observation; retain the open GA gate if reproduced. No passing assertion substituted for the known counterexample.
- Incomplete dependency assessment: all nine lock graphs, all publication metadata, strict existing exceptions and fresh advisory matches; missing dates fail closed. No new test.
- Publication differs from reviewed candidate: exact tag source, producing workflow checks, both publish steps, public integrity/provenance and extracted package file comparison. No local token publication or publisher changes.

### Runtime and recovery

Existing container `ds-v5-native-checks` ID `d53c56895e7decf9789f3ba8efedf686d3bf32340c14c8704d4ef4f4de8f85cc` has this worktree as its sole read-only source bind. It is stopped at investigation start. Stage fresh source in a separate declared container path; avoid concurrent builds sharing dist. Start only for the chart/package checks and stop/reverify after final runtime-dependent proof, on success, failure or interruption before any session pause. Sanitize all public findings and release text; complete private synthetic receipts stay ignored. Preserve all other runtimes, local branches, recovery refs and historical artifacts. The former chart patch prototype was deleted by human ruling and must not be recreated.

One observer or bounded quiet follow-up owns hosted waits. Never retry a semantic failure as infrastructure; inspect producing logs. A blocked metadata PR merge does not block publishing its explicitly authorized immutable source tag. If repository/release rules instead require that merge, report that concrete missing authority before it. Partial registry publication requires registry readback before any retry. No unpublish or existing-tag movement.

## Human correction — scripted changelog

The human requires changelog generation through release scripting, consistent with actual commits. The previous manual alpha.6 summary was an implementation mistake. At20:51UTC neither registry contained alpha.6; its queued CI40765156573 was canceled before a Publish job existed. Its immutable tag remains at2db49802f. The sole prior heartbeat is paused; no publication watcher competes. Continue the same authorized test-alpha outcome as the next unused version alpha.7, preserving both stable/latest mappings and all GA holds. Do not resume the canceled alpha.6 run. The generated alpha.7 comparison starts at publishedalpha.5 and includes original conventional commits. Known limitations belong in MIGRATION/roadmap/release evidence, not manually inserted changelog bullets.

## Progress

### Published October 28, 2026

The [alpha.7 tag](https://github.com/uzh-bf/design-system/tree/v5.0.0-alpha.7) identifies `b9ffd3b116ebc285679abc2458f3ec99150f19d3`. The release and focused correction reviews passed. The pinned release script generated the cumulative changelog from published alpha.5, including the Panels 4 breaking change. The canceled alpha.6 run stopped before publication. Keep its tag intact and its workflow canceled.

Both branch and tag workflows passed. The [publication run](https://github.com/uzh-bf/design-system/actions/runs/40768077868) published to npm and GitHub Packages. Both registries served alpha.7 under `alpha` and retained `latest` at 4.1.8 at publication time. Verification covered npm signatures and provenance for the tagged source and workflow.

Both registry downloads and a native npm repack matched byte for byte (304 files, SHA-256 `01914cd45125dfeebf2ce87770bde200176d74d08f4302cad0a4df628d8a94d4`). Compared with the local pnpm candidate, npm omitted the root MIT license file and serialized the equivalent package manifest differently. All published runtime, type, style, font and migration files matched. The maintainer deferred the license packaging correction.

### Consumer checkpoint and release metadata

The November 1 [Klicker run](https://github.com/uzh-bf/klicker-uzh/pull/6652) passed the focused Live Quiz checks at `f0dfec3b2c`. See the [GA roadmap](2026-08-10-v5-ga-readiness-roadmap.md) for remaining application, accessibility, chart and dependency checks.

On December 14 the maintainer authorized updating [the release PR](https://github.com/uzh-bf/design-system/pull/243), marking it ready and merging it into `v5` after successful checks. Verify the merged tree and workflows. The published tag remains the source of the registry artifact.
