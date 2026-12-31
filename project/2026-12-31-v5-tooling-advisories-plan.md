# Patch the v5 lint dependencies and publish alpha.8

## Approval summary

The December 31 request covers the eligible js-yaml and minimatch fixes, a checked merge into v5 and publication of `@uzh-bf/design-system@5.0.0-alpha.8` for Klicker testing. The first deliverable is a small dependency fix against [the verified tooling merge](https://github.com/uzh-bf/design-system/commit/67cae69b32e470cf4768a6dcde74d492fc706ba8). Update the two vulnerable transitive packages used by ESLint and typescript-eslint. Preserve all public package contracts, peer versions, visual output and the 14-day minimum release age.

The release follows the dependency merge and its own successful workflows. Generate the notes from the real commits, verify the package, then use the existing tag workflow to publish to the alpha channel on npm and GitHub Packages. Stable latest must remain 4.1.9. Keep the metadata PR separate and in draft for reconciliation. No promotion to main, application change or deployment is part of this batch.

The first useful proof is a lock comparison showing only the two intended version substitutions. Finish when the published artifacts match the reviewed candidate, both registries agree on their channels and npm provenance points at the exact release commit and workflow. A successful build alone cannot establish publication.

## Execution details

### Research and scope

The root ESLint configuration resolves js-yaml 4.3.2 through `@eslint/eslintrc@3.3.7` with range `^4.3.2`. The typescript-eslint parser resolves minimatch 11.0.10 through `@typescript-eslint/typescript-estree@8.74.0` with range `^11.0.1`. Both fixes fit the installed parents. Neither is a design-system runtime dependency.

- Set the existing js-yaml 4 override floor to [4.3.3](https://registry.npmjs.org/js-yaml/4.3.3), published December 6. It addresses the [resource consumption advisory](https://github.com/advisories/GHSA-2xrw-5p2q-h55j).
- Add a version-scoped minimatch 11 override below [11.0.13](https://registry.npmjs.org/minimatch/11.0.13), published December 12. Preserve the 3.x rule. This covers the [options cache](https://github.com/advisories/GHSA-49wm-jrhm-7jr8) and [defaults cache](https://github.com/advisories/GHSA-2mvf-44v5-7m6v) findings.
- [Minimatch 11.0.25](https://github.com/advisories/GHSA-p9q2-3w37-w9wr) reaches 14 days on January 8, 2027 at 21:29:13.651 UTC. Recheck it after 21:30 UTC. The [Koa finding](https://github.com/advisories/GHSA-hmmp-q352-cg4j) needs a compatible fix through Ladle 5.1.1, which requests Koa 2. No new exception or cross-major override.

### Sequence and verification

1. **Tooling fix.** Use branch `rs/v5-tooling-advisories` with Node 24.22.1 and pnpm 12.12.1 in an isolated container. Update only the two override rules in pnpm-workspace.yaml and regenerate pnpm-lock.yaml. Confirm the resolved parent paths, registry integrity and publication timestamps. Compare all nine locks against a single advisory response. Verify frozen installation, policy controls, lint, types, format, build, seven size and import checks and byte equality of compiled output. Review the exact change before landing. No public primitive or application behavior changes, so existing contract checks suffice. Update the GA roadmap with the verified residual risks.
2. **Landing.** Require passing head checks, review and unchanged scope. Squash the dependency PR into v5, verify its parent and tree and check both workflows on the merged SHA. Do not bypass required reviews. Preserve local worktrees. GitHub manages automatic removal of merged remote branches.
3. **Release metadata.** On a release branch from that merge, reproduce the [alpha boundary](2026-12-30-v5-tooling-migration-plan.md#landing-and-tooling-refresh) using an isolated generator checkout and the actual published alpha.7 tag. Use the pinned standard-version 9.5.0 with unchanged .versionrc.js, explicit version and automatic commit and tagging disabled. Keep the generated text verbatim. Validate every new commit link, the previous changelog suffix and the three-file delta in CHANGELOG.md, the design-system manifest and MIGRATION.md. Rebuild and compare the compiled files and public exports. Run the three packed and Next.js cells with fresh npm, native peer identity, server rendering, isolated RHF and the minimum versions. Check the metadata guard with a matching and a mismatching tag. Review the release diff and hold it through draft CI.
4. **Publication.** Require an unused alpha.8 tag and version, both alpha channels at alpha.7, stable latest at 4.1.9, unchanged v5 and the exact tested branch head. Create one annotated v5.0.0-alpha.8 tag and push it normally to the existing repository. Verify the tag object and peeled commit. Observe the tag runs and both publication steps in .github/workflows/main.yml. Check both registry versions, channels, downloaded integrity, every extracted file, exports, declarations, native npm installation and npm provenance. The previous native npm packaging difference for LICENSE.md remains deferred. Compare the two registries against the native npm pack, retaining the pnpm comparison separately.

### Recovery

Investigate a failed check using the producing logs. Retry an evidenced transient failure once before publication. Recheck both registries before any release recovery. On a partial publication, version collision, moved input, new runtime change or package mismatch, stop dependent publication actions and report the exact evidence. No tag movement, replacement, unpublish, manual publish, quiet waiver or blind retry. A source correction after landing needs its own reviewed commit and authorization for any new merge or release. Keep the exact tested artifact for comparison.

## Progress

- December 31 — Both registries serve alpha.7 and stable 4.1.9. The alpha.8 version and tag are unused. The previous rehearsal and its consumer checks provide a comparison baseline. The new release must use the post-fix source and fresh generated notes.
- Independent plan review confirmed the release gates and corrected an initial conflation of minimatch 11.0.13 and 11.0.25 after comparing their registry publication timestamps. Require a fresh registry check at the point of tag creation. No permanent tests are needed for this lock-only remediation. The current checks exercise both dependency paths and the published contracts.
- December 31 — The nine locks still contain 1,413 distinct registry versions. Only js-yaml 4.3.2 → 4.3.3 and minimatch 11.0.10 → 11.0.13 changed. Both installed parents resolve the selected versions. The eight fixture files and the integrity of every retained registry version are unchanged. The same npm advisory response identified five root matches before and two after the fixes. Both remaining matches are in development tooling. There were zero matches in the eight fixtures.
- A frozen install, build, type checking, lint, formatting, size and import checks, 27 dependency guard tests, 704 token assertions and 336 responsive checks passed. The 305-file archive matched the reviewed integration byte for byte. The existing release script, dependency policy, public types, JavaScript and CSS are unchanged.
