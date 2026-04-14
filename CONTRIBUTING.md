# Contributing

Thanks for helping build Epoch Streams.

## Setup

- Install Node.js and the Rust toolchain used by the workspace.
- Run `npm install` from the repo root before making changes.
- Use `npm run dev` for the scaffolded frontend and `cargo test` for contract
  work.
- Keep changes scoped so they are easy to review and easy to reason about.

## Coding Expectations

- Write clear, focused contract code for stream creation, cancellation, and
  top-ups.
- Prefer tests first when changing token distribution or state transitions.
- Preserve the scaffolded frontend behavior unless the change explicitly
  updates it.
- Match the existing Rust and TypeScript formatting conventions in the repo.

## Testing Expectations

- Run targeted tests before asking for review.
- For UI work, run `npm run lint` and `npm run typecheck`.
- For contract work, run `cargo test` and any feature-specific checks that
  cover the changed path.
- Include reproduction steps whenever a bug depends on a specific timestamp,
  token amount, or stream schedule.

## Scoped Issue Categories

Use a single category per issue so the backlog stays easy to route:

- `bug-report` for stream cancellation failures, math drift, or state replay
  regressions.
- `feature-proposal` for new stream lifecycle behavior, CLI support, or
  workflow improvements.
- `maintenance-task` for refactors, docs, dependencies, and test coverage
  updates.

When in doubt, choose the smallest issue type that matches the actual work.
