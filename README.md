# ProgramPilot

ProgramPilot is an open-source AI agent for technical program management. It helps a technical program manager see whether an engineering program is on track, where it is exposed, and what stakeholders need to hear.

**You are here: Chapter 1 — walking skeleton.** The API exposes `GET /health`, the React shell displays that status, and PostgreSQL starts beside them. The database is not queried yet. Program data begins in Chapter 2.

The build is guided. Each chapter has one outcome, lands on its own branch, and waits for review in a pull request. [docs/BUILDING.md](docs/BUILDING.md) is the map. This README is the product contract for every chapter that follows.

## Product overview

Engineering programs slip when status is scattered across issue trackers, pull requests, spreadsheets, and status meetings. ProgramPilot is a single place to watch a program: milestones, dependencies, risks, and the stakeholder update that falls out of that picture.

The agent reads engineering work, keeps a program model, and drafts the narrative a program manager would otherwise write by hand. People remain accountable for the program. The agent prepares the view and the draft.

## Problem statement

Technical program managers spend a large share of their week reconstructing state:

- Milestone dates live in trackers, docs, and side conversations.
- Dependencies surface late, often as a blocked issue rather than a managed link.
- Risk is a feeling in a meeting until someone writes it down.
- Stakeholder reports are assembled manually from partial, stale sources.

The cost is slow detection. A slipping milestone or a hidden dependency shows up in the update after the team has already lost time.

## Proposed solution

ProgramPilot keeps an explicit program model and refreshes it from the systems engineers already use.

1. Connect a program to GitHub and Jira and ingest the work that belongs to it.
2. Track milestones, dependencies, and risks as first-class records.
3. Flag conditions a program manager would investigate, such as a milestone with no recent movement or a dependency that is still open as its date approaches.
4. Draft a stakeholder report from the program model so the update matches the underlying work.
5. Keep model calls behind a provider interface so the product is not tied to one LLM vendor.

Retrieval over past decisions and documents (PostgreSQL with pgvector) is part of the long-term design. It is a later chapter. The first usable slice works from structured program data.

## Target users

| User | What they need from ProgramPilot |
| --- | --- |
| Technical program manager | A current picture of one program and a draft stakeholder update |
| Engineering manager | Milestone and dependency exposure for the teams they run |
| Engineering lead | A concise view of blocked work and upcoming commitments |
| Stakeholder (director, partner team, customer lead) | A report that states status, risks, and next milestones without requiring tracker access |

The primary user is the technical program manager. Other roles read the same program picture or the report generated from it.

## Use cases

1. **Monitor a program.** See open work, milestone dates, and recent movement for one engineering program.
2. **Identify risks.** Record a risk, link it to milestones or work items, and surface items that look stalled or blocked.
3. **Manage dependencies.** Record which milestone or work item depends on another, including dependencies that cross teams.
4. **Track milestones.** Keep target dates, owners, and status, and notice when a date is at risk.
5. **Report to stakeholders.** Generate a written status update from the current program model and edit it before it is shared.

## MVP scope

The MVP is one program, read-only integrations, a program model, and a drafted report. It is intentionally smaller than the long-term architecture.

**In the MVP**

- One program per deployment, described in configuration.
- Read-only GitHub and Jira ingestion for issues and pull requests that belong to that program.
- Persistent records for milestones, dependencies, and risks.
- A small set of deterministic signals (overdue or unmoved milestone, open blocker, dependency still unresolved near its date).
- A web UI to review the program picture and edit risks, dependencies, and milestones.
- A generated stakeholder report in Markdown, produced through a single LLM provider behind an interface.
- Local setup with Docker Compose, backend tests with pytest, and a GitHub Actions workflow that runs those tests.

**After the MVP**

- Several programs in one deployment, with a portfolio view.
- pgvector retrieval over decisions, notes, and prior reports.
- More than one LLM provider, selected by configuration.
- Delivery of reports to Slack or email.
- Writing status back to Jira or GitHub.
- Accounts, SSO, and multi-tenant hosting.

## Proposed system architecture

This is the target shape. None of these services exist in the repository yet.

```mermaid
flowchart LR
  subgraph clients [Clients]
    UI["React + TypeScript UI"]
  end
  subgraph app [Application]
    API["FastAPI"]
    Signals["Program signals"]
    LLM["LLM provider interface"]
  end
  subgraph data [Data]
    DB["PostgreSQL"]
    VEC["pgvector"]
  end
  subgraph sources [Sources]
    GH["GitHub"]
    Jira["Jira"]
  end
  UI --> API
  API --> Signals
  API --> DB
  API --> LLM
  Signals --> DB
  LLM --> VEC
  VEC --> DB
  API --> GH
  API --> Jira
```

| Piece | Responsibility |
| --- | --- |
| React UI | Program picture, milestone and risk editing, report review |
| FastAPI | HTTP API, ingestion jobs, report orchestration |
| Program model | Milestones, dependencies, risks, work items, and their links |
| Signals | Deterministic checks over the program model |
| LLM interface | Provider-agnostic calls used to draft narratives and summaries |
| PostgreSQL | System of record for the program model |
| pgvector | Later retrieval over notes, decisions, and past reports |
| GitHub and Jira connectors | Read program work from the systems of record |
| pytest | Backend tests, run locally and in GitHub Actions |
| Docker Compose | Local API, database, and UI |

The LLM never becomes the source of truth for dates, owners, or dependencies. Those stay in PostgreSQL. The model writes prose grounded in that data.

## Technology stack

| Concern | Choice | Status |
| --- | --- | --- |
| API | Python, FastAPI | Health check only |
| Web UI | React, TypeScript | Shell that displays API health |
| System of record | PostgreSQL | Compose service running; unused by the API |
| Retrieval | pgvector, RAG | Planned for after the MVP |
| Model access | Provider-agnostic LLM interface | Planned; one provider in the MVP |
| Engineering systems | GitHub and Jira integrations | Planned; read-only in the MVP |
| Tests | pytest | Covers `GET /health` |
| Local runtime | Docker Compose | API, web shell, and PostgreSQL |
| Continuous integration | GitHub Actions | Runs pytest and the frontend typecheck |
| License | MIT | In the repository |
| Language baseline for ignores | Python `.gitignore` | In the repository |

## Development roadmap

Chapters are the unit of work. Each one ends in a pull request. Details and the working agreement live in [docs/BUILDING.md](docs/BUILDING.md).

| Chapter | Outcome | Status |
| --- | --- | --- |
| 0. Product foundation | Vision, scope, architecture, and build path recorded in the repo | Merged |
| 1. Walking skeleton | FastAPI app, React shell, PostgreSQL, Docker Compose, pytest, and GitHub Actions — health check only | In review |
| 2. Program model | Schema and API for a program, milestones, dependencies, and risks | Planned |
| 3. Integrations | Read-only GitHub and Jira ingestion into the program model | Planned |
| 4. Signals | Deterministic risk and slippage flags on top of stored records | Planned |
| 5. Program view | UI to inspect the program and edit milestones, dependencies, and risks | Planned |
| 6. Stakeholder report | Markdown report drafted through the LLM interface from the program model | Planned |
| 7. Retrieval | pgvector index over notes, decisions, and prior reports | Planned |

## What exists today

| Item | Status |
| --- | --- |
| Public GitHub repository | Present |
| MIT License | Present |
| Python `.gitignore` | Present |
| Product and build documentation | Present |
| `GET /health`, pytest, and the React shell | In this branch, awaiting review |
| Docker Compose for the API, the shell, and PostgreSQL | In this branch, awaiting review |
| GitHub Actions workflow for pytest and the shell typecheck | In this branch, awaiting review |
| Program model, connectors, signals, reports, retrieval | Planned in the chapters above |

The Compose database user and password are `programpilot`. That pair is a local development default committed so `docker compose up` works without a secret file. It is not a credential for any hosted environment.

No provider tokens or API keys belong in the repository. Local secrets stay in untracked environment files when later chapters introduce them.

## Run the walking skeleton

From this branch:

```bash
docker compose up --build
```

| Surface | URL |
| --- | --- |
| Web shell | http://localhost:5173 |
| API health | http://localhost:8000/health |
| PostgreSQL | `localhost:5432`, database `programpilot` |

The shell reads `/health` through the Vite dev server, which proxies to the API. The API does not open a database connection.

Backend tests, without Docker:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
cd backend && pytest
```

## License

Released under the [MIT License](LICENSE).
