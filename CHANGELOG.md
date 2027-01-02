# @okfit/action

## 0.1.0

### Features

- The first version of the action: it checks a repository's OKF bundles with okfit, puts an annotation on each offending line of a pull request, writes a job summary, and passes or fails the step. It needs no token and installs nothing.
- It runs the okfit your project has installed, or the one inside the action. For `pull_request_target` and `workflow_run` only the one inside the action runs.
- `fail-on` sets the lowest severity that fails the step: `error` (the default), `warning` or `never`. The number of findings, the JSON report and the okfit version are outputs. [#11][#11]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @effected/commands | dependency | updated | ^0.31.0 | ^0.31.1 |
| @effected/github-actions | dependency | updated | ^0.47.0 | ^0.47.1 |
| @effected/semver | dependency | updated | ^0.27.0 | ^0.27.1 |

[#14][#14]

### Thanks

Thanks to [@savvy-web-staging](https://github.com/apps/savvy-web-staging) and [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#11]: https://github.com/okfit-dev/action/pull/11

[#14]: https://github.com/okfit-dev/action/pull/14
