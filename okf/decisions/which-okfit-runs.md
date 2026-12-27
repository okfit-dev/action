---
type: Decision
title: 'The project''s okfit runs if there is one, else the copy in the action'
description: 'Why the action has two sources for okfit, and why only its own copy runs for an event with secrets.'
status: draft
tags:
  - ci
  - security
---

# The project's okfit runs if there is one, else the copy in the action

## Context

The action has to work in a repository with no `package.json`. In a project that has okfit installed, it also has to agree with what the developer sees in a terminal.

Some events run with the repository's secrets and often check out a pull request's code. In such a checkout `node_modules` or a workspace package can be the pull request's own program.

## Decision

- `okfit: auto` runs the project's okfit: `@okfit/cli` as resolved from `working-directory`, or the one `@okfit/plugin` carries. Without one it runs the copy in the action.
- `okfit: project` fails when the project has none. `okfit: bundled` always runs the copy.
- For `pull_request_target` and `workflow_run` the project's okfit is not looked for. `auto` runs the copy, and `project` is an error.
- Whichever runs is a child process of the Node.js that runs the action, started with an argument list and no shell. The action reads only its JSON report, so both sources go through the same code.
- The summary and the outputs say which one ran.

## Alternatives rejected

- **Install a pinned okfit from npm.** It is slow, needs the network, and can differ from the project's version.
- **Only the copy in the action.** It is quick, but CI could disagree with the project's own okfit.
- **Fall back to the copy when the project's report cannot be read.** It would hide that the two disagree. The step fails, and the message names `okfit: bundled`.

## Consequences

- The action's release holds the built files of one okfit version, so a new okfit release needs a new action release.
- Other events can have secrets too, `issue_comment` and `workflow_dispatch` among them. The action does not know what they checked out, so the README tells their authors to use `okfit: bundled`.
- A package manager that keeps no `node_modules`, such as Yarn with Plug'n'Play, reads as no okfit installed.
- The copy cannot check for secrets, because the scanner is native code that a project installs.
