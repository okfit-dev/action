# okfit-dev/action

A GitHub Action that will validate a repository's [OKF](https://github.com/open-knowledge-format/open-knowledge-format) bundles with okfit and report the findings on the pull request. It is not built yet.

## Development

```bash
pnpm install
pnpm run lint
pnpm run lint:md
```

Pull requests are checked by [`silk.yml`](.github/workflows/silk.yml), which runs
[savvy-web/silk-action](https://github.com/savvy-web/silk-action) with an inline plan. Commits are
conventional and signed off ([DCO](DCO)). See [CONTRIBUTING.md](CONTRIBUTING.md).
