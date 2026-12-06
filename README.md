<div align="center">

<img src="frontend/public/favicon.svg" width="72" alt="AgentOffice logo" />

# AgentOffice

**Turn an idea into a project, with your own AI team.**

Describe what you're building. AgentOffice helps define the work, assemble specialist AI agents, and
deliver results you can review, while you stay in charge of every approval and every dollar.

![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-orchestration-1C3C3C)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Phaser](https://img.shields.io/badge/Phaser-3-8A2BE2)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![BYOK](https://img.shields.io/badge/BYOK-Anthropic%20%7C%20OpenAI-black)
![Tests](https://img.shields.io/badge/tests-89%20backend%20·%2022%20UI%20·%207%20e2e-brightgreen)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Status:** a working, local-first application that you run on your own computer. It is **not a
hosted SaaS**, and it is at an early stage: it works end to end, but has not been validated with
customers yet. → [Venture overview](docs/VENTURE_OVERVIEW.md) · [10-step walkthrough](docs/PRODUCT_WALKTHROUGH.md)

</div>

---

## The problem

People working on substantial projects already use AI, but they coordinate it by hand across
separate chats and tools:
- context gets lost between conversations;
- nobody clearly owns the research, the spec or the testing;
- outputs arrive unreviewed;
- when a requirement changes, someone has to work out by hand what is now wrong.

The result is inconsistent work, difficult review and expensive rework.

## What it looks like

<img src="docs/images/walkthrough/walkthrough.gif" width="860" alt="Slideshow of a real project: describe an idea, answer the project manager's questions, review the brief and team, approve the plan, enter the office, inspect an agent, message the PM, review deliverables with a QA finding, delivery summary" />

<sub>A **real project run with OpenAI models** (GPT-5.4 project manager, GPT-5.4 mini specialists),
recorded from the application by Playwright on 2026-12-05 for an estimated **$0.19**. Nothing was
staged; details are in the [walkthrough](docs/PRODUCT_WALKTHROUGH.md).</sub>

<p>
<img src="docs/images/walkthrough/06-office.png" width="49%" alt="The pixel-art office: Bea is working; Dev is labelled 'waiting: Bea'" />
<img src="docs/images/walkthrough/07-agent.png" width="49%" alt="Dev's panel: waiting for Bea to finish the project brief before building the MVP, with a Message Dev button" />
</p>

## How it works

1. **Describe your idea.** Write a sentence or two, optionally attaching files. Your AI project
   manager asks only the questions that change the project, and drafts an editable brief in which
   every line is labelled *from you* or *AI proposal*.
2. **Review your team and plan.** AgentOffice proposes the smallest team of specialist agents (for
   example an architect, a developer and a QA reviewer), each with a model, a responsibility and
   permissions, plus a work plan. You customize anything and set a budget. **Nothing runs until
   you click Approve & Start Project.**
3. **Manage the work.** In the project's office you can:
   - see who is working, who is waiting on a teammate and who needs you;
   - click any agent to inspect its work;
   - message the team or one agent;
   - answer questions;
   - change requirements mid-project, with rework limited to what is affected.
4. **Receive reviewed deliverables.** A QA agent checks the work against acceptance criteria and
   sends it back for targeted rework. You get versioned deliverables, a delivery summary and a ZIP
   export, then accept or request a revision.

→ The full tour with screenshots is in **[docs/PRODUCT_WALKTHROUGH.md](docs/PRODUCT_WALKTHROUGH.md)**.

## Why it's different (a hypothesis we're testing)

Visual agents and multi-model teams are **not unique**; other products offer them. AgentOffice
focuses on **managing a project that changes**, which a single chat assistant or an agent
visualization doesn't do on its own:

| | A generic AI assistant | AgentOffice |
|---|---|---|
| **Who does what** | One conversation does everything | Named agents own tasks; you see who waits on whom |
| **Your control** | Prompt and hope | You approve the brief, team and plan; changes and approvals are never taken from a chat message |
| **When requirements change** | Re-explain and redo | It works out which work is affected, estimates the rework cost, and blocks delivery of anything still based on the old rule |
| **Quality** | Unreviewed output | Independent QA findings, versioned deliverables, requirement traceability |
| **Cost** | Discovered on the bill | A budget checked before every AI call; per-agent and per-task costs |
| **Experience** | A text box | An approachable office that non-engineers can read at a glance |

Whether the office is actually more usable than a plain dashboard has not been tested with users
yet.

## Who it's for (segments under validation)

- **Solo founders and independent builders:** MVP specs, competitor research, prototypes.
- **University students:** capstones, product and research assignments.
- **Product managers and business analysts:** requirements, user stories, stakeholder changes and
  review.

These are hypotheses. Customer discovery is the next step (see the
[venture overview](docs/VENTURE_OVERVIEW.md) and the [product strategy](docs/PRODUCT_STRATEGY.md)).

## Evidence so far

**Real AI models (OpenAI gpt-5.4 and gpt-5.4-mini).** Small samples, with every artifact and usage
record committed under [`docs/`](docs):

- **[End-to-end acceptance test](docs/AGENTOFFICE_E2E_ACCEPTANCE_REPORT.md).** A full client journey
  driven through the UI, with a mid-project requirement change. Targeted rework cost about 14–20% of
  redoing the run. 5 defects were found and fixed. Est. $0.46.
- **[Single agent vs team](docs/CHANGE_MANAGEMENT_VALIDATION.md).** Same brief, same change, same
  model, on one task:

  | Single agent vs team, gpt-5.4, one task | Single agent | Team |
  |---|---|---|
  | Blind rubric score (AI evaluator, blinded) | 19 / 35 | **29 / 35** |
  | Deterministic deliverable checks | 14 / 16 | **16 / 16** |
  | Real defects caught by its own QA | 0 (no QA) | **3** |
  | Estimated cost | **$0.14** | $0.51 |
  | Execution time | **69 s** | 187 s |

  On this task the team produced better, more testable documents for about 3.6× the cost.
  AgentOffice lets you choose that trade-off.
- **[Recorded walkthrough](docs/PRODUCT_WALKTHROUGH.md).** A full project from idea to delivery: 3
  clarifying questions, a 4-agent team, a Flask MVP with tests, and a real QA finding (the brief
  over-described the app) fixed through targeted rework. Est. $0.19.
- **[Redesigned journey smoke test](docs/UX_JOURNEY_REDESIGN.md#7-test-results-2026-11-25).** The
  real PM asked 3 relevant questions, recorded labelled assumptions, and recommended a 4-agent
  team. It treated "target families instead" as a requirement change to confirm rather than apply.
  Est. $0.06.

<img src="docs/images/change-impact.png" width="760" alt="Change impact card from a real OpenAI run (earlier UI version): the PM proposes that the change replaces requirement R-009" />

<sub>Change-impact card from the real acceptance run (an earlier version of the UI).</sub>

**Automated tests (scripted, non-AI provider):**
- 88 backend tests, run against real PostgreSQL and the Docker sandbox;
- 22 UI unit tests;
- 7 Playwright browser tests, including the full first-time-user journey at desktop and phone sizes.

**Not yet done:**
- no usability study with real users;
- no live test with Anthropic models;
- no hosted deployment.

## Getting started

**You need:** macOS or Linux, [Docker Desktop](https://www.docker.com/products/docker-desktop/),
Python 3.11+, Node 18+, and an **API key** from the
[Anthropic Console](https://console.anthropic.com/) and/or the [OpenAI platform](https://platform.openai.com/).
A Claude Pro or ChatGPT Plus subscription does not include API credits. AI usage is billed to your
own key, and AgentOffice enforces the project budget you set.

```bash
git clone https://github.com/niloyfaiyaz/AgentOffice.git
cd AgentOffice
./agentoffice start
```

The first start installs everything, starts PostgreSQL in Docker, builds the code sandbox and the UI,
then opens **http://127.0.0.1:8765** with a one-time sign-in link.

1. Open **Settings** and paste your API key. It's stored in your OS keychain, never in the database
   or the browser.
2. Click **+ New project** and describe your idea.

```bash
./agentoffice open        # sign this browser in again (e.g. after clearing cookies)
./agentoffice stop --all   # stop everything
./agentoffice logs         # server and worker logs
./agentoffice test         # backend and UI test suites
./agentoffice cleanup-test-data   # dry run: find synthetic test projects (--mark hides, --delete --yes removes)
```

## Architecture

```mermaid
flowchart LR
  UI["Browser<br/>React · Phaser office"] -- "REST + SSE (loopback)" --> API[FastAPI]
  API --> DB[(PostgreSQL<br/>single source of truth)]
  W["Durable worker<br/>LangGraph run graph"] --> DB
  W --> P["Provider adapters<br/>Anthropic · OpenAI"]
  W --> T["Permission-checked tools"]
  T --> S["Docker sandbox"]
```

- **One state, one engine, one event stream.** The LangGraph run graph and the task table in
  Postgres drive execution. Every state change is an event, and the office renders only those
  events. Nothing animates for show.
- **Durable.** A leased worker survives restarts. Agent conversations are checkpointed, so tasks
  pause, wait for you and resume.
- **Traceable.** Requirements are versioned items (R-001…). Tasks link to the requirements they
  implement, and each deliverable version records its requirements and inputs. This powers change
  impact and the stale-delivery gate.
- **Controlled spend.** Budgets per project, agent and task are checked before every call. When the
  budget is tight, a call's output is capped rather than the work stopping.

**Tech stack:**
- **Backend:** Python, FastAPI, Pydantic, LangGraph (+ Postgres checkpointer), SQLAlchemy and
  Alembic, the official `anthropic` and `openai` SDKs, keyring and cryptography.
- **Frontend:** React, TypeScript, Vite, Tailwind, Phaser 3 (original procedural pixel art),
  TanStack Query, Radix Dialog and Popover, cmdk.
- **Testing:** pytest, Vitest with React Testing Library, Playwright.

More detail:
- [Architecture](docs/ARCHITECTURE.md)
- [UX journey](docs/UX_JOURNEY_REDESIGN.md)
- [Engineering report](docs/ENGINEERING_REPORT.md)
- [Open-source assessments](docs/OPEN_SOURCE_FOUNDATION_ASSESSMENT.md) and the
  [UX foundations assessment](docs/UX_OPEN_SOURCE_FOUNDATIONS.md)
- [Third-party notices](THIRD_PARTY_NOTICES.md)

## Privacy and security

- **Local-first.** Projects, files and history live on your machine (PostgreSQL in Docker, files
  under `data/`). There is no telemetry.
- **BYOK.** Keys go to your OS keychain, with an encrypted-file fallback. Prompts go only to the
  providers *you* configure.
- **Locked local API.** The app binds to `127.0.0.1`, and every request needs a random per-install
  token. The launcher signs your browser in with an HttpOnly, same-site cookie. Host-header checks
  block DNS rebinding, and a required header blocks cross-site writes.
- **Private database.** PostgreSQL listens on `127.0.0.1` only, with a random per-install password in
  the git-ignored `.env`.
- **Sandboxed code.** Agent-written code runs in throwaway Docker containers with no network, a
  read-only root, a non-root user and resource limits. Each run needs your authorization.
- **Untrusted inputs and server-side permissions.** Uploaded documents are wrapped as data, and an
  agent can't grant itself new tools.
- **Supply chain.** Images are pinned by digest and dependencies are audited. See
  [SECURITY.md](SECURITY.md).

These controls are designed for a single user on their own computer. They have not been
independently audited.

## Known limitations

- **Verification:** only OpenAI is verified live; the Anthropic adapter is contract-tested only.
- **Requirement links:** the PM links tasks to requirements too broadly, which limits how much work
  a change can preserve. Lineage is per document, not per section.
- **Cost estimates:** a plan estimate appears only after 3 completed tasks per model in your own
  history.
- **Responsiveness:** replies are not streamed, so project-manager replies take a few seconds.
- **Web research:** only through Anthropic's built-in search.
- **Usability:** the onboarding is unvalidated with real users.

The roadmap is in the [product strategy](docs/PRODUCT_STRATEGY.md#9-gaps-requiring-future-work).

## Contributing

Interested in joining as a founding teammate? Start with the
**[venture overview](docs/VENTURE_OVERVIEW.md)**.

Issues and pull requests are welcome. Run `./agentoffice test` (and
`cd frontend && npx playwright test`) before submitting.

## Configuration

| Variable | Default | Purpose |
|---|---|---|
| `AGENTOFFICE_PORT` | `8765` | UI and API port (always bound to 127.0.0.1) |
| `AGENTOFFICE_DATABASE_URL` | local Docker Postgres | Database connection |
| `AGENTOFFICE_DB_PASSWORD` | random, in `.env` | Password for the local Docker Postgres |
| `AGENTOFFICE_API_TOKEN` | random, in `data/api-token` | Local API token (send as `Authorization: Bearer …`) |
| `AGENTOFFICE_DATA_DIR` | `./data` | Uploads, exports, sandbox scratch |
| `AGENTOFFICE_CREDENTIAL_BACKEND` | `auto` | `keyring` or `encrypted_file` |
| `AGENTOFFICE_CREDENTIAL_PASSPHRASE` | — | Unlock secret for the encrypted-file fallback |
| `AGENTOFFICE_ENABLE_TEST_PROVIDER` | off | Scripted, **non-AI** provider used by automated tests |

## License

[MIT](LICENSE). You're free to use, modify and distribute it, including commercially.

<div align="center">
<br/>
<sub>Built with Claude Code. Every pixel is original procedural art, with no third-party sprites.</sub>
</div>
