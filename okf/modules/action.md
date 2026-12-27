---
type: Module
title: The action
description: 'The code that finds okfit, runs it, reads its report and writes annotations, a summary and outputs.'
resource: ../../src
x-okfit-kind: action
status: draft
tags:
  - architecture
  - release
---

# The action

## Purpose

Run `okfit validate` over a project's OKF bundles in a workflow, and show the findings on the pull request. The contract with a workflow is [its inputs and outputs](../interfaces/action-inputs-outputs.md).

It has no rules of its own. It reads okfit's JSON report and decides from the findings and `fail-on` whether the step fails. okfit's exit code matters only when there is no report: any code but 0, 1 and 2 fails the step with okfit's own message, and so does output that is not a report of schema 1.

## Layout

| File | What it does |
| --- | --- |
| `src/main.ts` | The entry point: runs the program only on a runner |
| `src/program.ts` | The steps in order |
| `src/inputs.ts` | Reads the inputs, with the defaults of `action.yml` |
| `src/okfit.ts` | [Finds okfit](../decisions/which-okfit-runs.md), checks the Node.js version and runs it |
| `src/report.ts` | Decodes the report, counts, and turns a finding's path into one from the workspace |
| `src/annotations.ts`, `src/summary.ts` | What a person sees |
| `src/text.ts` | Makes untrusted text visible and one line |
| `lib/scripts/copy-okfit.ts` | Copies the okfit CLI into `dist/okfit` |

## Paths in a report

okfit names a file from its bundle's directory, and a bundle from the project root it found, which may be a parent of `working-directory`. The report's `root` is that project root when the report has several bundles or none, and the bundle's own directory when it has one. `locate` in `src/report.ts` handles both. A file outside the workspace gets an annotation with no file.

## Untrusted text

A pull request can write every name, path and message in a report. Line breaks and hidden characters are spelled as escapes, workflow commands are escaped, and Markdown and HTML are made inert. A path with a hidden character is shown in the message and is not used as the annotation's file.

okfit's process does not get the step's inputs, its output files, the job's own credentials, or `OKFIT_TRUSTED_ROOTS`, the variable that lets a project's profile code run.

## Build

`pnpm build` bundles `src/main.ts` into `dist/main.js` and copies the runtime files of the installed `@okfit/cli` into `dist/okfit`, with its third-party licences. It fails when that CLI depends on other packages, because the action installs nothing. `OKFIT_CLI_DIR` names another built package to copy.

## Release

A workflow runs `dist/` from the tagged commit, so `dist/` is in the repository, byte for byte as `pnpm build` writes it. `.github/workflows/action.yml` fails a pull request whose `dist/` differs from a fresh build. It also uses the action from the checkout on Linux, macOS and Windows runners: once on this repository, which has to pass, and once on a broken bundle, which has to fail.

Releases come from changesets. The Savvy Web bot opens a release pull request, which `ci:version` versions. After its merge the bot makes the bare version tag, such as `0.1.0`, and the GitHub release. `.github/workflows/branch-sync.yml` then moves `v0` to it. The package is private, so nothing goes to npm.

To ship a new okfit:

1. Move `@okfit/pnpm-plugin-okfit` in `pnpm-workspace.yaml` to the release that has it, and install.
2. Run `pnpm build` and commit `dist/`. It holds no version of the action, so a version bump never changes it.
3. Add a changeset.

`branch-sync.yml` also evens the `dev` branch out with `main` after every push to `main`. It uses the variable `APP_CLIENT_ID` and the secret `APP_PRIVATE_KEY`.
