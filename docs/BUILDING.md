# Building ProgramPilot

ProgramPilot is built one chapter at a time. You set the product outcome. The change shows up on a branch, in a pull request, for you to review. Merging is the moment a chapter becomes part of the project.

This file is the standing guide. The product contract is the [README](../README.md).

## How a chapter works

1. **Name the outcome.** One sentence that says what will be true when the chapter is done. Chapter 0's outcome is a written product foundation and no application code.
2. **Inspect the repository.** Start from what is already on `main`. Leave unrelated work untouched.
3. **Open an issue.** The issue states the outcome, what is in scope, and what is out of scope.
4. **Branch from `main`.** Branch names follow the chapter: `docs/...` for documentation, `feat/...` for product behavior.
5. **Make the change.** Only what the issue allows. Planned behavior stays labeled as planned until a later chapter implements it.
6. **Open a pull request** that links the issue. The pull request explains what changed and how to judge it.
7. **Review.** You read the diff as the program owner. Comments change the chapter. Approval is yours.
8. **Merge when it matches the product.** Merges go through the pull request. No one pushes the chapter straight to `main`.

## Working agreements

- `main` stays reviewable. Feature work lands through a pull request.
- A chapter does not merge itself.
- Documentation names a capability as planned until the code for it is in the repository.
- Secrets and API keys stay out of git. Chapters that need a provider add a committed example env file with empty values and an ignored local env file.
- Tests arrive with the code they cover, starting in Chapter 1. Chapter 0 has no test suite because it has no application.

## Where you are

| | |
| --- | --- |
| Chapter | 0 — product foundation |
| Issue | https://github.com/tejeshrem/programpilot/issues/1 |
| Branch | `docs/project-foundation` |
| Your move | Review the pull request. The README should match the product you intend to build. |

## Chapter 0 decisions

These are the decisions this chapter records. Change any of them in review and the README changes with your comment.

| Topic | Decision |
| --- | --- |
| Primary user | Technical program manager |
| Job to be done | Monitor a program, surface risk and dependency exposure, draft the stakeholder update |
| MVP cut | One program, read-only GitHub and Jira, structured milestones and risks, deterministic signals, one LLM provider for the report draft |
| Source of truth | PostgreSQL for dates, owners, dependencies, and risks. The LLM writes prose from that data. |
| Later, not MVP | Portfolio view, pgvector retrieval, multiple providers, Slack or email delivery, write-back, accounts and SSO |
| Stack | FastAPI, React and TypeScript, PostgreSQL, pgvector, pytest, Docker Compose, GitHub Actions |
| License | MIT, already on `main` |

## What Chapter 1 will ask of you

Chapter 1 starts only after Chapter 0 is merged. Its outcome is a walking skeleton:

- A FastAPI process with a health endpoint.
- A React and TypeScript shell that can call that endpoint.
- PostgreSQL available beside them in Docker Compose.
- pytest covering the health endpoint.
- A GitHub Actions workflow that runs pytest.

Still out of Chapter 1: program schema, GitHub, Jira, reports, and pgvector. Those are Chapters 2 through 7.

When you are ready for that chapter, open it the same way: an issue, a branch, a pull request, and your review.
