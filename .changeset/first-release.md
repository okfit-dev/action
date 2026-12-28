---
"@okfit/action": minor
---

## Features

- The first version of the action: it checks a repository's OKF bundles with okfit, puts an annotation on each offending line of a pull request, writes a job summary, and passes or fails the step. It needs no token and installs nothing.
- It runs the okfit your project has installed, or the one inside the action. For `pull_request_target` and `workflow_run` only the one inside the action runs.
- `fail-on` sets the lowest severity that fails the step: `error` (the default), `warning` or `never`. The number of findings, the JSON report and the okfit version are outputs.
