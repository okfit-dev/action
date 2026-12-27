# okfit-dev/action

A GitHub Action that checks a repository's [Open Knowledge Format (OKF)](https://github.com/open-knowledge-format/open-knowledge-format) bundles with [okfit](https://github.com/okfit-dev/okfit). It puts an annotation on each offending line of the pull request and writes a job summary.

It has no release yet: `v0` below is the tag it will have.

## Usage

```yaml
name: okf
on: pull_request
permissions:
  contents: read
jobs:
  okf:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: okfit-dev/action@v0
```

It needs no token and installs nothing. A repository with no OKF bundle passes, and the summary says so.

### Inputs

| Input | Default | Meaning |
| --- | --- | --- |
| `working-directory` | `.` | The project root, relative to the workspace |
| `config` | found by okfit | Path of a config file, relative to `working-directory` |
| `bundle` | every bundle | Check one bundle by its name |
| `fail-on` | `error` | The lowest severity that fails the step: `error`, `warning` or `never` |
| `okfit` | `auto` | Which okfit runs: `auto`, `project` or `bundled` |

Which checks run, and at what severity, is set in the project's okfit config.

### Outputs

| Output | Meaning |
| --- | --- |
| `errors`, `warnings`, `info` | The number of findings of each severity |
| `report` | Path of okfit's JSON report |
| `okfit-version` | The version of the okfit that ran |
| `okfit-source` | `project` or `bundled` |

### Which okfit runs

With `okfit: auto` the action runs the okfit your project has installed (`@okfit/cli`, or `@okfit/plugin`, which carries it), so that CI and your terminal agree. Install your dependencies before this step for that. Without one, it runs the copy inside the action.

For `pull_request_target` and `workflow_run` only the copy inside the action runs, and `okfit: project` is an error. Those events have the repository's secrets, and an okfit in the checkout could be a pull request's own code. Other events that you give secrets and a pull request's checkout, such as `issue_comment`, need `okfit: bundled`.

### Good to know

- A step fails whatever `fail-on` says when okfit itself could not run, for example because its config is malformed.
- GitHub shows only the first few annotations of each level. The job summary has the full counts.
- Annotation paths start at the workspace, so check your repository out there, without the `path` input of `actions/checkout`.
- The copy inside the action does not check for secrets, because the scanner okfit uses is installed separately. The summary says "not checked".
- A self-hosted runner needs version 2.330.0 or newer, the first with a Node.js that okfit supports.

## Development

```bash
pnpm install
pnpm test       # builds the action into a temporary directory and runs it over small repositories
pnpm typecheck
pnpm lint
pnpm lint:md
pnpm build      # writes dist/, which is committed
```

Commit `dist/` with every change to `src/` or to the okfit version. Pull requests are checked by [`silk.yml`](.github/workflows/silk.yml), and by [`action.yml`](.github/workflows/action.yml), which compares `dist/` with a fresh build and uses the action on Linux, macOS and Windows. Commits are conventional and signed off ([DCO](DCO)). See [CONTRIBUTING.md](CONTRIBUTING.md).
