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

A workflow runs `dist/` from the tagged commit, so `dist/` has to be in the repository. It is ignored for now, because the newest published okfit (0.26.0) still depends on other packages. The first release has to:

1. Move `@okfit/cli` to a release with no dependencies.
2. Remove `**/dist` from `.gitignore`, run `pnpm build` and commit `dist/`.
3. Add a check to pull requests that runs `pnpm build` and then `git diff --exit-code dist`, so that `dist/` always matches the source.
4. Remove the stand-in for a CLI with dependencies from `vitest.setup.ts`.
5. Tag the version, and move the `v0` tag to it.

Every okfit release after that needs steps 1, 2 and 5: a new CLI, a new build and a new tag.
