# AgentOffice: venture overview

*For prospective founding teammates. About a 5-minute read. Status as of December 2026.*

**In one sentence:** AgentOffice is a visual workspace where you describe a project, approve a
proposed AI team and plan, and then manage that team's work through to reviewed deliverables.

**Where we are:** a working, local-first application built by a solo founder (with Claude Code as the engineering assistant) and tested end to end. It is
**not** a deployed product, has **no customers or revenue yet**, and needs customer validation and a
stronger product experience. We are looking for teammates to do exactly that.

---

## 1. The problem

People working on substantial projects already use AI, but they coordinate it by hand, across
separate chat windows and tools:

- **Lost context.** Each conversation starts over, and requirements live in someone's head or a
  scattered document.
- **Unclear ownership.** Nobody "owns" the research, the spec or the testing; it is all one chat.
- **Hard to review.** AI output arrives unchecked against what was actually asked for.
- **Expensive change.** When a requirement changes, you work out by hand which earlier outputs are
  now wrong, and you usually redo too much or too little.
- **Invisible cost.** Spend is noticed after the fact.

## 2. The solution

AgentOffice turns that into a managed project:

1. **Describe** the idea in plain language. An AI project manager asks only the questions that
   matter and drafts a structured, editable brief.
2. **Review** the proposed team (specialist agents with distinct responsibilities and models) and
   a work plan, then approve. Nothing runs before approval.
3. **Manage** the work in a pixel-art office:
   - see who is working and who is waiting on whom;
   - answer questions and message individual agents;
   - change requirements mid-project;
   - receive versioned deliverables reviewed by a QA agent.

Users bring their own Anthropic or OpenAI API key (BYOK). Data stays on their machine.

See it: [product walkthrough](PRODUCT_WALKTHROUGH.md), 10 steps recorded from a real project run with
OpenAI models for about $0.19.

## 3. Who it is for (customer segments *under validation*)

These are hypotheses, not validated markets:

| Segment | Example project | Why they might care |
|---|---|---|
| **Solo founders and independent builders** | An MVP spec, competitor research, a prototype | They need breadth of expertise without hiring, and visible cost |
| **University students** | A capstone, a product-management assignment, a research project | They need structure, critique against a rubric, and (eventually) AI use that respects course rules |
| **Product managers and business analysts** | Requirements, user stories, stakeholder changes | They need traceability, controlled change and defensible QA |

We have **not** run structured customer interviews yet. This is the most important open work.

## 4. Why it could be different (a hypothesis, not a claim)

Visual agents and multi-model orchestration are **not unique**: several products offer them,
including Relevance AI, CrewAI, Taskade and various "agent office" visualizations. The bet is on
**managing evolving projects**, through a combination of:

- **Visible team ownership:** every task has a named agent, and you can see who is waiting on whom.
- **Human oversight:** brief, team and plan are proposals you approve. Requirement changes, scope
  changes and approvals are never taken from a casual chat message.
- **Change-aware execution:** a changed requirement reworks only the affected work, shows an
  estimated rework cost, and blocks delivery of anything still based on the old rule.
- **Versioned, reviewed deliverables:** QA findings, requirement traceability and lineage.
- **Cost visibility:** budgets are enforced before every AI call, with per-agent and per-task
  breakdowns.
- **An approachable office:** a friendly, game-like view for non-engineers. Whether it beats a
  plain dashboard is untested.

## 5. Technical progress (what exists today)

- **A complete local application:** a React/TypeScript UI with a Phaser office, a FastAPI backend,
  LangGraph orchestration, PostgreSQL, a Docker code sandbox, and one-command install (`./agentoffice start`).
- **The full journey:** conversational discovery, editable brief, recommended team, integrated plan
  approval, project workspace, messaging, global inbox, deliverables with QA, and handover.
- **Engineering depth:**
  - durable execution that survives restarts;
  - versioned requirements with change-impact analysis;
  - enforced budgets;
  - a locked local API;
  - keys stored in the OS keychain;
  - sandboxed code execution.
- **Tests:**
  - 88 backend tests;
  - 22 UI unit tests;
  - 7 browser end-to-end tests, including a full first-time-user journey.

  These use a scripted (non-AI) test provider.
- **Real-model runs with OpenAI** (total ≈ $1.53 across all runs, including the $0.19 recorded walkthrough):
  - A full acceptance journey with a mid-project change. Targeted rework cost about 14–20% of
    redoing the run.
  - A single-agent vs team comparison on one task. The team scored **29/35 vs 19/35** on a blind
    rubric, but cost **3.6×** as much and took **2.7×** as long. That is a real trade-off, not a
    free win.
- **Not yet done:**
  - no live test with Anthropic models;
  - no usability study;
  - no cloud deployment;
  - no billing.

## 6. Open business questions

1. **Which segment is strongest?** Founders, students and PMs/BAs have different budgets, urgency
   and channels.
2. **Will people pay for the coordination layer** when the underlying AI is already paid for, or
   would they rather stitch chats together for free?
3. **How should pricing work with BYOK?** Options include a subscription for the workspace, a
   managed-key option with margin, or free and open-core.
4. **Local-first or cloud?** Local is private and cheap to run but harder to install. Cloud is
   easier to adopt, but adds hosting, security and compliance work.
5. **Is the office actually more usable** than a conventional dashboard, or is it mainly a
   memorable demo?
6. **Is the team worth 3.6× the cost?** For which projects does multi-agent quality justify the
   price, and how do we show that to a buyer?

## 7. Where a teammate could lead (prospective, not assigned)

| Area | Examples of first work |
|---|---|
| **Engineering and infrastructure** | Anthropic live verification; tighter requirement linking; a cloud or desktop distribution path; reliability and performance |
| **UX and product design** | Usability sessions with 5–10 target users; simplifying the plan review and model choice; onboarding; the office as a usable interface, not just a visual |
| **Customer discovery, strategy and growth** | Interviews across the three segments; a pricing hypothesis; the competitive landscape; a pilot with a course, an incubator or a PM team; the McGinnis narrative |

## 8. Venture status

AgentOffice is an **early-stage project with a working prototype**. It has:
- no users beyond the founder;
- no traction claims;
- no market-size claims.

Its strength is a substantial, honestly tested product foundation. What it needs now:
- evidence that a specific group of people wants this enough to use it and pay for it;
- a first-run experience that makes the value obvious in minutes.

**Further reading:**
- [README](../README.md);
- [product walkthrough](PRODUCT_WALKTHROUGH.md);
- [product strategy](PRODUCT_STRATEGY.md);
- [technical architecture](ARCHITECTURE.md);
- real-model evidence: the [acceptance report](AGENTOFFICE_E2E_ACCEPTANCE_REPORT.md) and the
  [change management validation](CHANGE_MANAGEMENT_VALIDATION.md).
