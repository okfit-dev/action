---
type: Interface
title: Inputs and outputs of the action
description: 'What a workflow gives the action, what it gets back, and when the step fails.'
resource: ../../action.yml
x-okfit-kind: runtime
status: draft
tags:
  - ci
  - github
---

# Inputs and outputs of the action

A workflow uses the action after a checkout. It needs no token and no permission beyond reading the contents.

## Inputs

| Input | Default | Meaning |
| --- | --- | --- |
| `working-directory` | `.` | The project root, relative to the workspace. okfit looks for its config from here, then in the parents |
| `config` | empty | Path of a config file, relative to `working-directory`. Empty: okfit finds it |
| `bundle` | empty | The name of one bundle to check. Empty: every bundle of the project |
| `fail-on` | `error` | The lowest severity that fails the step: `error`, `warning` or `never` |
| `okfit` | `auto` | [Which okfit runs](../decisions/which-okfit-runs.md): `auto`, `project` or `bundled` |

Another value for `fail-on` or `okfit` fails the step. No input sets which checks run, because that belongs in the project's okfit config. No input lets profile code run.

## Outputs

| Output | Meaning |
| --- | --- |
| `errors`, `warnings`, `info` | The number of findings of each severity |
| `report` | Absolute path of the JSON report, as okfit printed it, in the runner's temporary directory |
| `okfit-version` | The version of the okfit that ran |
| `okfit-source` | `project` or `bundled` |

The counts and the report are written before the step fails for its findings. They are not set when there is no report.

## When the step fails

- There is a finding at or above `fail-on`.
- okfit could not check the project, or its report cannot be read, whatever `fail-on` says.
- An input is not valid, or `okfit: project` was asked for and cannot run.
- The runner's Node.js is older than okfit supports. GitHub's runner has a new enough one since version 2.330.0.

A project with no bundle passes.

## Annotations and summary

Each finding is one annotation, errors first, with its file, line and column when it has them. Errors, warnings and info become GitHub's errors, warnings and notices. GitHub shows only the first few of each level.

The job summary has the full counts, a row for each bundle, which okfit ran, and the findings by file. The list stops at 128 KiB, the least severe left out first, and says how many are missing. For each bundle it says whether secrets were checked, and "not checked" with the reason when they were not.
