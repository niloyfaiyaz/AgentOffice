# AgentOffice product walkthrough

*A 10-step tour of one project, from an idea to reviewed deliverables.*

> **About these screenshots.**
> - **What they show:** real application screens, recorded automatically by Playwright while a real
>   project went through the real UI, server, worker and database.
> - **Who answered:** to make the recording free and repeatable, AgentOffice's **scripted test
>   provider** answered instead of an AI model. It is deterministic, not AI, and the screens say so
>   ("test provider — not AI").
> - **With your own API key,** the same screens show your AI team's actual questions, plans and
>   documents.
> - **Real-model evidence** is kept separate, in [§ Real-model evidence](#real-model-evidence).
>
> To reproduce the recording: `cd frontend && CAPTURE=1 npx playwright test e2e/capture.spec.ts`

![The whole walkthrough as a short animation](images/walkthrough/walkthrough.gif)

---

## 1. Describe your project

Start with a sentence or two about what you want to build. There are no forms to fill in, and you
don't choose agents or AI models first. You can attach files (notes, a brief, data) or start from an
example.

The page explains what happens next:
1. A project manager will ask a few questions.
2. You review the proposed team and plan.
3. **No work starts until you approve.**

AI calls use your own API key and are billed by your provider.

![New project screen](images/walkthrough/01-describe.png)

## 2. Answer a few clarifying questions

Your AI **project manager** (Pat) reads the idea and asks only the questions whose answers change the
project, such as who it is for and what you need delivered. You can:
- click an answer;
- type your own;
- say **"I don't know"**, in which case the PM makes a reasonable assumption and labels it for you to
  check.

![The project manager's clarifying questions](images/walkthrough/02-clarify.png)

## 3. Review the generated brief

On the right, AgentOffice fills in a structured **project brief**:
- objective and audience;
- scope;
- deliverables and requirements;
- constraints, assumptions and success criteria.

Every line is labelled so you can see where it came from:

| Label | Meaning |
|---|---|
| **From you** | Taken from what you wrote |
| **AI proposal** | Suggested by the PM; adopted only when you confirm |
| **Edited by you** | Your own change; the AI never overwrites it |

Edit anything, then **Confirm brief**. Each line becomes a numbered requirement (R-001, R-002…) that
the team must follow and that later changes are tracked against.

![The editable project brief](images/walkthrough/03-brief.png)

## 4. Review the recommended team and models

AgentOffice proposes the **smallest team** that covers the brief. Each agent card shows:
- what the agent is responsible for;
- why it's needed;
- which AI model it would use, and its cost tier;
- what it's allowed to do, such as "Run code in the sandbox" or "Ask the client questions".

Untick anyone you don't need, then **Accept team**. Afterwards you can change any agent's model,
instructions, permissions or spending limit.

![Recommended team](images/walkthrough/04-team.png)

## 5. Approve the work plan

The project manager drafts a **work plan**: tasks, who does what, dependencies, deliverables,
acceptance criteria, risks and any permissions it needs. You review it on **one screen** together
with the requirements, the team and a **project budget** that is checked before every AI call.

You can reassign or remove tasks, ask for a revision, or reject. Nothing runs until you click
**Approve & Start Project**. The button stays disabled, with the reason shown, if an agent's AI
provider isn't connected.

![Integrated review and approval](images/walkthrough/05-review.png)

## 6. Enter the office

After approval you land in the project's **office**:
- **Where things stand:** the last update, what each agent is doing, and the next step for you.
- **The pixel-art office:** each character's position and label come from what actually happened in
  the project. Nothing is animated for show.

In this example:
- **Archie** (software architect) is at the client desk with ✋ **needs you**: he has a question.
- **Dev** (developer) shows **waiting: Archie**: his task depends on Archie's.

![Project overview](images/walkthrough/06-overview.png)

![The pixel-art office](images/walkthrough/06-office.png)

## 7. Inspect an agent's work

Click any agent, in the office or in the list beside it, to open their panel. It shows:
- what they're doing now, in plain language;
- what they're waiting for and why;
- their dependencies and latest output;
- recent actions;
- AI model and estimated cost so far;
- a button to **message them directly**.

The private reasoning of the AI model is not shown. You see recorded actions, hand-offs and results.

![Agent panel](images/walkthrough/07-agent.png)

## 8. Talk to the team through project messages

**Messages** works like a workplace chat:
- **Project team thread:** your project manager is the default contact.
- **One thread per specialist.**

Messages are part of the project record. If a message sounds like it **changes the requirements or
the scope**, AgentOffice doesn't act on it silently. It asks whether to record it as a formal change
request, which then shows you exactly which work is affected and what the rework would cost.

![Project messages with a suggested change request](images/walkthrough/08-messages.png)

## 9. Resolve a question or blocker

Archie's question appears in his thread and as a decision card. Answer by clicking an option or by
just typing a reply. The answer is recorded, Archie continues, and Dev can start once Archie's work
is done. Your **Inbox** collects open questions and decisions from every project.

![Answering an agent's question](images/walkthrough/09-question.png)

## 10. Review deliverables and QA findings

The **QA reviewer** (Quinn) checks every deliverable against the acceptance criteria.

In this run, Quinn found a major gap ("does not list open questions"). Archie revised the document,
and Quinn's re-review marked the finding **resolved**, without restarting the project.

Each deliverable is versioned and shows:
- which requirements it implements;
- which inputs it was derived from.

![Deliverables with QA findings](images/walkthrough/10-deliverables.png)

When the work is done, the **delivery summary** collects:
- the objective and the deliverables;
- requirement coverage and QA results;
- assumptions and total estimated cost;
- actions to **accept**, **request a revision** or **export everything as a ZIP**.

![Delivery summary](images/walkthrough/11-handover.png)

![Inbox](images/walkthrough/12-inbox.png)

**On a phone-sized screen** the same views stack vertically. The automated checks confirm there is
no sideways scrolling.

<p>
<img src="images/walkthrough/14-phone-new-project.png" width="32%" alt="New project screen on a phone" />
<img src="images/walkthrough/13-phone-overview.png" width="32%" alt="Project overview on a phone" />
</p>

---

## Real-model evidence

The walkthrough above uses the scripted test provider. Separately, AgentOffice has been run with
**real OpenAI models** (gpt-5.4 and gpt-5.4-mini) through the same application. All evidence is
committed:

| Test | What it showed | Est. cost |
|---|---|---|
| [End-to-end acceptance](AGENTOFFICE_E2E_ACCEPTANCE_REPORT.md) (Nov 20) | A full client journey including a mid-project requirement change. Targeted rework cost about 14–20% of a run, versus 100% for a restart. 5 defects found and fixed | $0.46 |
| [Change management and single vs multi-agent](CHANGE_MANAGEMENT_VALIDATION.md) (Nov 21) | On one task the team scored 29/35 on a blind rubric versus 19/35 for a single agent, at about 3.6× the cost and 2.7× the time | $0.65 |
| [Redesigned-journey smoke test](UX_JOURNEY_REDESIGN.md#7-test-results-2026-11-25) (Nov 25) | The real PM asked 3 relevant questions, made labelled assumptions and recommended 4 agents. It classified "target families instead" as a requirement change (suggested, not applied) and drafted a plan | $0.06 |

These are small samples (one task each). They show the system works with real models; they do not
show that it is better than alternatives in general.

The change-impact card below is from the real acceptance run, on an earlier version of the UI. The PM
proposed exactly which requirements the client's change replaced:

![Change impact from a real OpenAI run](images/change-impact.png)

---

## What a first-time user may still find confusing (Dec 2026 audit)

We reviewed the journey as a founder, graduate student or PM opening AgentOffice for the first time.

**Fixed in this pass:**
- The first screen didn't say what AgentOffice is or what happens after you submit. It now has a
  headline, a three-step journey and a "See how it works" section with real screenshots.
- "Start project" sounded like work would begin immediately. It is now **Plan my project**, with a
  note that no work starts before approval and that AI calls bill your own provider key.
- In test mode, the first screen said the PM "can't ask questions" although the scripted provider
  does ask them. It now explains test mode accurately. The banner also flashed before settings had
  loaded; it now waits for them.
- Technical terms: "run" now reads as "round of work" or "the work" (for example "Stop the work"),
  and the office board shows "Status: waiting for you" instead of "Run 1: blocked".
- Model IDs such as `openai/gpt-5.4-mini` are shown as "GPT-5.4 mini (OpenAI)".
- Agent cards called the tool count "responsibilities"; it is now "permissions".
- On a phone, the Team & costs tab scrolled sideways. That is fixed, and covered by an automated check.

**Still open** (needs observation of real users, not more automation):
- **Too many terms on the work plan screen.** It is dense (tasks, dependencies, requirement refs,
  permissions, QA). Its column labels may still need plain-language help.
- **Choosing models.** Nontechnical users may not know which AI model to pick; the defaults are
  sensible, but the choice is not explained.
- **Budget amount.** First-time users have no feel for what a reasonable project budget is until they
  have some history (the cost estimate needs at least 3 completed tasks per model).
- **Long project-manager waits.** Replies take about 5–15 s with no streaming text.
- **Phase strip.** It is informational only; users may expect to click it.

Automated tests show the journey **works**. Only watching real people use it can show it is
**intuitive**.
