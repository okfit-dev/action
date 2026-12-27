---
type: Project
title: okfit GitHub Action
description: 'A GitHub Action that runs okfit over a repository''s OKF bundles in CI.'
status: draft
---

# okfit GitHub Action

## Purpose

This repository holds a GitHub Action that runs okfit in a workflow: it validates a repository's OKF bundles and reports the findings on the pull request. [The action](modules/action.md) describes the code, and what the first release still needs.

## Boundaries

It owns the action's code, its `action.yml` and its release. okfit itself, and the rules it checks, live in the okfit monorepo.

## Non-goals

- No rules of its own: the action reports what okfit reports.
- It writes nothing to the repository, posts no comments and needs no token.
