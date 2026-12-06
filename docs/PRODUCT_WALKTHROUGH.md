# AgentOffice product walkthrough

*A 10-step tour of one real project, from an idea to reviewed deliverables.*

> **About these screenshots.** They come from a **real project run with real AI models** on
> 2026-12-05:
> - **Models:** OpenAI GPT-5.4 for the project manager and GPT-5.4 mini for the specialists.
> - **How it was recorded:** Playwright drove the application in a browser and saved what was on
>   screen. Nothing was edited or staged.
> - **Cost:** estimated **$0.19** in total. The project budget was $0.55, set before the first AI call.
> - **Evidence:** [walkthrough-evidence/real-walkthrough.json](walkthrough-evidence/real-walkthrough.json)
>   holds the step log, the tasks and usage by model.
> - **One exception:** step 9 uses a clearly labelled example from the scripted test provider,
>   because no agent needed to ask a question in this run.
>
> To record it again: `node frontend/e2e/acceptance/real-walkthrough.mjs` (uses your API key, with a
> budget). A free, deterministic version is `cd frontend && CAPTURE=1 npx playwright test e2e/capture.spec.ts`,
> which writes to `images/walkthrough-scripted/`.

![The walkthrough as a short slideshow](images/walkthrough/walkthrough.gif)

---

## 1. Describe your project

Start with a sentence or two about what you want to build. There are no forms, and you don't choose
agents or AI models first. You can attach files (notes, a brief, data) or start from an example.

The page explains what happens next:
1. A project manager asks a few questions.
2. You review the proposed team and plan.
3. **No work starts until you approve.**

AI calls use your own API key and are billed by your provider.

![New project screen](images/walkthrough/01-describe.png)

## 2. Answer a few clarifying questions

Your AI **project manager**, Pat, read the idea and asked three questions, each with a reason:
- *"Do you want user accounts/sign-in, or should anyone with a shared trip link participate?"* This
  decides permissions, privacy and scope.
- How should the itinerary be generated?
- Do activities need dates and times?

You can click an answer, type your own, or say **"I don't know"**; the PM then makes a reasonable
assumption and labels it for you to check. While you answer, the brief on the right is already
filling in.

![The project manager's clarifying questions](images/walkthrough/02-clarify.png)

## 3. Review the generated brief

After the answers, Pat updated the **project brief**:
- objective and audience;
- 6 requirements and 2 deliverables;
- 7 items in scope and 7 out of scope (for example "Native mobile apps", "Booking or purchasing travel");
- 4 assumptions for you to review;
- success criteria.

Pat also asked one last question about who can edit the itinerary. You can confirm without answering
it; open questions stay visible.

Every line is labelled so you can see where it came from:

| Label | Meaning |
|---|---|
| **From you** | Taken from what you said |
| **AI proposal** | Suggested by the PM; adopted only when you confirm |
| **Edited by you** | Your own change; the AI never overwrites it |

Confirming turns each line into a numbered requirement (R-001…R-029 here). The team must follow
them, and later changes are tracked against them.

![The editable project brief](images/walkthrough/03-brief.png)

## 4. Review the recommended team and models

Pat recommended the **smallest team** that covers the brief:
- **Bea** (business analyst): requirements and acceptance criteria;
- **Dev** (developer): the web app and its tests;
- **Quinn** (QA reviewer): independent review.

Each card shows:
- the agent's responsibility and why it's needed;
- the AI model (GPT-5.4 for the PM, the cheaper GPT-5.4 mini for specialists);
- the typical cost of a task on that model, from this installation's history;
- what the agent is allowed to do.

Untick anyone you don't need. After accepting, you can change any agent's model, instructions,
permissions or spending limit.

![Recommended team](images/walkthrough/04-team.png)

## 5. Approve the work plan

Pat drafted a **work plan**:
1. Bea prepares the editable brief.
2. Dev builds the MVP after Bea finishes.
3. Quinn reviews.

It is shown on **one screen** together with:
- the requirements;
- the team and models;
- the project budget, checked before every AI call;
- an **estimated cost of about $0.09**, based on past tasks.

You can reassign or remove tasks, ask for a revision, or reject. Nothing runs until you click
**Approve & Start Project**.

![Integrated review and approval](images/walkthrough/05-review.png)

## 6. Enter the office

After approval you land in the project's **office**:
- **Where things stand:** the last update, what each agent is doing, and the next step for you.
- **The pixel-art office:** each character's position and label come from what actually happened in
  the project. Nothing is animated for show.

Here **Bea** is *working*, and **Dev** shows *waiting: Bea*, because his task depends on hers.

![Project overview](images/walkthrough/06-overview.png)

![The pixel-art office](images/walkthrough/06-office.png)

## 7. Inspect an agent's work

Click any agent to open their panel. Dev's panel shows:
- he is **waiting for Bea to finish "Prepare the editable project brief"** before starting "Build
  the trip planning web application MVP";
- what that task involves;
- his dependency, still *Running*;
- that nothing has been delivered yet;
- his AI model and cost so far;
- a **Message Dev** button.

The private reasoning of the AI model is not shown. You see recorded actions, hand-offs and results.

![Agent panel](images/walkthrough/07-agent.png)

## 8. Talk to the team through project messages

**Messages** works like a workplace chat: a project-team thread with your PM, plus one thread per
specialist.

Asked what the team was working on, Pat answered from the project's actual status. Then we wrote
*"Actually, it should target families planning holidays instead of friends."* Pat recognised this
as a **requirement change**, and AgentOffice offered **"Record as a change request"** instead of
silently changing anything. Recording it would show exactly which work is affected and what the
rework would cost, for you to confirm.

![Project messages with a suggested change request](images/walkthrough/08-messages.png)

## 9. Resolve a question or blocker

When an agent needs a decision mid-project, it stops and waits for you:
- its question appears in its thread and in your **Inbox**;
- you answer by clicking an option or simply typing a reply;
- the task then continues with your answer.

In this real run no agent needed to ask: the open questions were settled during discovery (step 2),
and the only decision left for us was final acceptance (step 10). The screenshot below is
therefore an **example from the scripted test provider (not AI)**, showing the same screen when the
architect asks which customer segment to prioritise.

![Example: answering an agent's question (scripted test provider, not AI)](images/walkthrough/09-question-scripted.png)

## 10. Review deliverables and QA findings

The team delivered:
- the brief;
- a working Flask app (`src/app.py`, `templates/index.html`);
- tests (`tests/test_app.py`) and `requirements.txt`;
- a QA report and a delivery summary.

**Quinn, the QA reviewer, found a real problem** (F-001, major). The brief described a separate
"select activities" step, but the code only supports ordering.

Bea revised the brief, and Quinn's re-review marked the finding **resolved**. The project did not
restart.

Each deliverable is versioned and shows which requirements it implements and which inputs it came
from.

![Deliverables with QA findings](images/walkthrough/10-deliverables.png)

The **delivery summary** collects everything in one place:
- the objective and 7 deliverables;
- **requirement coverage:** 15 of 22 requirement items are linked to completed work, and the rest
  are listed. Links show which work cites a requirement; they are not proof it is met.
- QA results and assumptions;
- total estimated cost (**$0.19**);
- **accept**, **request a revision** and **export everything as a ZIP**.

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

Besides this walkthrough ($0.19), AgentOffice has been run with **real OpenAI models** (gpt-5.4 and
gpt-5.4-mini) in these tests. All evidence is committed:

| Test | What it showed | Est. cost |
|---|---|---|
| [End-to-end acceptance](AGENTOFFICE_E2E_ACCEPTANCE_REPORT.md) (Nov 20) | A full client journey including a mid-project requirement change. Targeted rework cost about 14–20% of a run, versus 100% for a restart. 5 defects found and fixed | $0.46 |
| [Change management and single vs multi-agent](CHANGE_MANAGEMENT_VALIDATION.md) (Nov 21) | On one task the team scored 29/35 on a blind rubric versus 19/35 for a single agent, at about 3.6× the cost and 2.7× the time | $0.65 |
| This walkthrough (Dec 5) | Discovery, team, plan, execution, QA rework and delivery, recorded from the UI | $0.19 |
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
