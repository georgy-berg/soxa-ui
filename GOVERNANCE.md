# Soxa UI governance

## Maintainer

[@youra-h](https://github.com/youra-h) maintains all packages and is the only person who merges
pull requests into `main`.

## How decisions are made

- **Contributors** propose changes through pull requests. Anyone can review a change, reproduce a
  bug or suggest a test. Please share findings on the pull request so the author can respond.
- **The maintainer** decides whether to accept a change. For changes beyond typos and obvious bug
  fixes, agree on the approach in an issue before starting work. Record the decision there so
  other contributors can follow it.
- **Breaking public API changes** need a separate decision and migration instructions under the
  [compatibility policy](README.md#compatibility-and-support). Get the maintainer's agreement
  before working on `packages/setup/protected/`.

## Review and merge

When another contributor marks a pull request ready for review, GitHub requests a review from
the maintainer through [CODEOWNERS](.github/CODEOWNERS). The author addresses feedback on the
same branch. Once checks pass and conversations are resolved, the maintainer makes the final
decision and merges accepted changes.

A review approval does not grant permission to merge. The repository's branch rules restrict
updates to `main` to the administrator.

See [Contributing to Soxa UI](CONTRIBUTING.md) for setup, tests and pull request instructions.
