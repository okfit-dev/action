# CLAUDE.md

okfit-dev's GitHub Action: it runs `okfit validate` over a project's OKF bundles and reports annotations, a job summary and outputs. It has no release yet.

- The knowledge bundle is `okf/`; start at `okf/index.md`. Run okfit as `pnpm exec okfit`.
  - The code, the build and what a release has to do: `okf/modules/action.md`.
  - The inputs and outputs: `okf/interfaces/action-inputs-outputs.md`. Change it, `action.yml` and `README.md` together.
  - Which okfit runs, and why: `okf/decisions/which-okfit-runs.md`.
- Effect v4 and the `@effected` kit, at the versions of `catalog:effected`.
- Everything in okfit's report is untrusted, because a pull request can write it. It goes through `visible` (`src/text.ts`) before a log line or an annotation, and through `prose` or `code` (`src/summary.ts`) before the summary.
- Tests live in `__test__/`, never in `src/`. `pnpm test` builds the action into a temporary directory, so it never touches `dist/`. `OKFIT_CLI_DIR` names another built `@okfit/cli` for `pnpm test` and `pnpm build`.
- `dist/` is committed: run `pnpm build` after a change to `src/` or to the okfit version, and commit the result. `.github/workflows/action.yml` checks it, and uses the action on three platforms. Never commit a `dist/` built from an unreleased okfit.
- Pull requests run `.github/workflows/silk.yml`: `savvy-web/silk-action@dev` (unreleased) with an inline plan. Keep the plan's operations in step with the checks described in CONTRIBUTING.md.
- Commits are conventional and DCO signed off; never commit on `main`.
- Check with `pnpm typecheck`, `pnpm lint`, `pnpm lint:md` and `pnpm exec okfit validate`.
