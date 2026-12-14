---
type: Project
title: okfit GitHub Action
description: 'A GitHub Action, not built yet, that runs okfit over a repository''s OKF bundles in CI.'
status: draft
---

# okfit GitHub Action

## Purpose

This repository will hold a GitHub Action that runs okfit in a workflow: it validates a repository's OKF bundles and reports the findings on the pull request.

## Boundaries

It owns the action's code, its `action.yml` and its release. okfit itself, and the rules it checks, live in the okfit monorepo.

## Non-goals

Nothing is built yet. No rules of its own: the action reports what okfit reports.
