// REAL-PROVIDER product walkthrough capture.
//
// Drives the redesigned journey on the user's own AgentOffice install with the existing,
// authorized provider connection (through AgentOffice only; no direct provider calls) and saves
// screenshots of the authentic application states for docs/PRODUCT_WALKTHROUGH.md.
//
// Safety: the local API token is read from data/api-token and never printed or saved. The project
// budget is set BEFORE the first model call, and the run is cancelled if estimated spend passes CAP.
// Real models are non-deterministic, so each step adapts to what actually happens.
//
//   node frontend/e2e/acceptance/real-walkthrough.mjs   (BUDGET=0.55 CAP=0.58 by default)
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../../..");
const BASE = process.env.BASE_URL ?? "http://127.0.0.1:8765";
const BUDGET = Number(process.env.BUDGET ?? 0.55);
const CAP = Number(process.env.CAP ?? 0.58);
const DOCS = path.join(ROOT, "docs/images/walkthrough");
const PUBLIC = path.join(ROOT, "frontend/public/how-it-works");
const TOKEN = fs.readFileSync(path.join(ROOT, "data/api-token"), "utf8").trim();
const IDEA = "Build a simple trip planning web app where friends can suggest activities, vote on them, and generate a shared itinerary.";
const H = { Authorization: `Bearer ${TOKEN}`, "X-AgentOffice-Client": "1", "Content-Type": "application/json" };

const t0 = Date.now();
const log = [];
const note = (msg, data) => {
  const e = { t: ((Date.now() - t0) / 1000).toFixed(0), msg, ...(data ? { data } : {}) };
  log.push(e);
  console.log(`[${e.t}s] ${msg}${data ? " " + JSON.stringify(data).slice(0, 240) : ""}`);
};
const api = async (method, p, body) => {
  const r = await fetch(`${BASE}/api${p}`, { method, headers: H, body: body ? JSON.stringify(body) : undefined });
  if (!r.ok) throw new Error(`${method} ${p}: ${r.status} ${await r.text()}`);
  return r.json();
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
fs.mkdirSync(DOCS, { recursive: true });
fs.mkdirSync(PUBLIC, { recursive: true });

const browser = await chromium.launch({ headless: true, executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await ctx.newPage();
const consoleErrors = [];
page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
const shot = async (name, opts = {}) => {
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(DOCS, `${name}.png`), fullPage: !!opts.fullPage });
  if (opts.public) await page.screenshot({ path: path.join(PUBLIC, `${opts.public}.png`) });
  note(`screenshot ${name}`);
};
let pid = null;
const spend = async () => (await api("GET", `/projects/${pid}/state`)).estimated_spend_usd;
const guard = async () => {
  const s = await spend();
  if (s > CAP) {
    note("CAP REACHED - cancelling", { spend: s });
    const st = await api("GET", `/projects/${pid}/state`);
    if (st.current_run && !["completed", "failed", "cancelled"].includes(st.current_run.status)) await api("POST", `/runs/${st.current_run.id}/cancel`);
    throw new Error("spending cap reached");
  }
  return s;
};

try {
  await page.goto(`${BASE}/api/auth/session?token=${encodeURIComponent(TOKEN)}`); // sets the HttpOnly cookie; token not in screenshots

  // 1. Describe (screenshot only; the project is created via the API so the budget exists before any call)
  await page.goto(`${BASE}/new`);
  await page.getByRole("button", { name: "Product Requirements" }).waitFor();
  await page.getByLabel("Describe your project").fill(IDEA);
  await shot("01-describe", { fullPage: true });
  const v = await api("POST", "/discovery", { text: IDEA });
  pid = v.project.id;
  await api("PUT", `/projects/${pid}/budget`, { budget_usd: BUDGET });
  note("project created; budget set before any model call", { pm: `${v.pm.provider}/${v.pm.model_id}`, budget: BUDGET });
  if (v.pm.provider === "scripted-test") throw new Error("no real provider connected");
  await api("POST", `/projects/${pid}/discovery/turn`, {});
  note("discovery turn 1", { spend: await guard() });

  // 2. Clarifying questions (real PM)
  await page.goto(`${BASE}/new/${pid}`);
  await page.getByLabel("Questions from your project manager").waitFor({ timeout: 20_000 }).catch(() => {});
  await shot("02-clarify");
  for (let round = 0; round < 2; round++) {
    const d = await api("GET", `/projects/${pid}/discovery`);
    if (!d.brief.questions.length) break;
    const answers = d.brief.questions.map((q) => `${q.question} — ${q.options?.[0] ?? "I don't know; please make a reasonable assumption."}`).join("\n");
    const box = page.getByLabel("Reply to your project manager");
    await box.fill(answers);
    await box.press("Enter");
    await page.getByText(/is thinking/).waitFor({ state: "detached", timeout: 120_000 }).catch(() => {});
    await page.waitForTimeout(1500);
    note(`answered round ${round + 1}`, { spend: await guard() });
  }

  // 3. Brief
  await page.reload();
  await page.getByLabel("Objective / problem statement").waitFor();
  await shot("03-brief", { fullPage: true });
  await page.getByRole("button", { name: "Confirm brief & choose team" }).click();

  // 4. Team
  await page.getByRole("heading", { name: "Recommended team" }).waitFor({ timeout: 30_000 });
  await shot("04-team", { fullPage: true });
  await page.getByRole("button", { name: "Accept team" }).click();
  await page.getByRole("button", { name: /for the work plan/ }).click();

  // 5. Review and approve
  await page.getByText("Work plan — edit assignments or remove tasks").waitFor({ timeout: 180_000 });
  note("plan drafted", { spend: await guard() });
  await page.waitForTimeout(1500);
  await shot("05-review", { public: "review" });
  await shot("05-review-full", { fullPage: true });
  await page.getByRole("button", { name: "Approve & Start Project" }).click();
  await page.waitForURL(new RegExp(`/p/${pid}$`), { timeout: 30_000 });

  // 6-7. Office and agent inspection while work is in progress
  let gotOffice = false, gotAgent = false, gotQuestion = false, gotMessages = false;
  const deadline = Date.now() + 20 * 60_000;
  while (Date.now() < deadline) {
    const st = await api("GET", `/projects/${pid}/state`);
    const spent = await guard();
    const run = st.current_run;
    const working = st.agents.filter((a) => ["working", "reviewing", "communicating"].includes(a.status));
    if (!gotOffice && working.length) {
      await page.goto(`${BASE}/p/${pid}`);
      await page.waitForTimeout(3000);
      await shot("06-overview");
      await page.getByRole("img", { name: /Pixel-art office/ }).scrollIntoViewIfNeeded();
      await shot("06-office", { public: "office" });
      // Prefer an agent waiting on a teammate; otherwise one at work.
      const btns = page.getByRole("list", { name: "Agents" }).getByRole("button");
      const waiting = btns.filter({ hasText: /Waiting for (?!you)/ });
      const target = (await waiting.count()) ? waiting.first() : btns.filter({ hasText: /Working|Reviewing/ }).first();
      if (await target.count()) {
        await target.click();
        await page.getByRole("dialog").waitFor();
        await page.waitForTimeout(1500);
        await shot("07-agent", { public: "agent" });
        await page.keyboard.press("Escape");
        gotAgent = true;
      }
      gotOffice = true;
      // 8. Messages while the team works
      await page.getByRole("link", { name: /^Messages/ }).click();
      const pmName = st.agents.find((a) => a.is_orchestrator).display_name;
      const box = page.getByLabel(`Message ${pmName}`);
      await box.fill("What is the team working on right now, and what will I get first?");
      await box.press("Enter");
      await page.getByText(/Sending…/).waitFor({ state: "detached", timeout: 90_000 }).catch(() => {});
      await box.fill("Actually, it should target families planning holidays instead of friends.");
      await box.press("Enter");
      await page.getByText(/Sending…/).waitFor({ state: "detached", timeout: 90_000 }).catch(() => {});
      await page.waitForTimeout(1500);
      await shot("08-messages");
      const no = page.getByRole("button", { name: "No, it was just a message" });
      if (await no.count()) await no.last().click();
      gotMessages = true;
      note("office, agent and messages captured", { spend: await guard() });
    }
    // 9. Resolve whatever the team actually asks for
    for (const ap of st.pending_approvals) {
      if (ap.kind === "clarification") {
        const thread = st.agents.find((a) => a.id === ap.agent_id && !a.is_orchestrator) ? `agent:${ap.agent_id}` : "team";
        await page.goto(`${BASE}/p/${pid}/messages/${thread}`);
        await page.waitForTimeout(1500);
        if (!gotQuestion) { await shot("09-question"); gotQuestion = true; }
        const opt = ap.payload?.options?.[0];
        await api("POST", `/approvals/${ap.id}/decide`, opt ? { decision: "answer", answer: opt } : { decision: "reject", comment: "Proceed with stated assumptions" });
        note("answered clarification", { q: ap.title, a: opt ?? "(assumptions)" });
      } else if (ap.kind === "tool_authorization") {
        await page.goto(`${BASE}/p/${pid}`);
        await page.getByRole("button", { name: "Allow once" }).first().waitFor({ timeout: 15_000 });
        if (!gotQuestion) { await page.getByText("Needs your decision").scrollIntoViewIfNeeded(); await shot("09-question"); gotQuestion = true; }
        await page.getByRole("button", { name: "Allow until this round of work ends" }).first().click();
        note("authorized tool for this round of work", { title: ap.title });
      } else if (ap.kind === "task_failure") {
        await api("POST", `/approvals/${ap.id}/decide`, { decision: "approve", option: "retry" });
        note("retried failed task", { title: ap.title });
      } else if (ap.kind === "budget") {
        note("budget decision requested - stopping (will not raise the budget)", { spend: spent });
        throw new Error("budget reached");
      } else if (ap.kind === "stale_artifacts") {
        await api("POST", `/approvals/${ap.id}/decide`, { decision: "approve", option: "rework" });
      }
    }
    if (run.status === "completed" || ["failed", "cancelled"].includes(run.status)) {
      note(`run ${run.status}`, { spend: spent });
      break;
    }
    await sleep(4000);
  }

  // 10. Deliverables, QA findings, handover, inbox
  await page.goto(`${BASE}/p/${pid}/deliverables`);
  const arts = await api("GET", `/projects/${pid}/artifacts`);
  const findings = await api("GET", `/projects/${pid}/findings`);
  const reviewed = arts.find((a) => a.category === "deliverable" && findings.some((f) => f.artifact_id === a.id))
    ?? arts.find((a) => a.category === "deliverable");
  if (reviewed) await page.goto(`${BASE}/p/${pid}/deliverables?artifact=${reviewed.id}`);
  await page.waitForTimeout(2000);
  await shot("10-deliverables", { fullPage: true });
  await page.goto(`${BASE}/p/${pid}`);
  const summary = page.getByRole("heading", { name: "Delivery summary" });
  if (await summary.count()) { await summary.scrollIntoViewIfNeeded(); await page.waitForTimeout(1000); await shot("11-handover", { public: "handover" }); }
  await page.goto(`${BASE}/inbox`);
  await page.waitForTimeout(1500);
  await shot("12-inbox");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${BASE}/p/${pid}`);
  await page.waitForTimeout(1500);
  await shot("13-phone-overview");
  await page.goto(`${BASE}/new`);
  await page.waitForTimeout(800);
  await shot("14-phone-new-project");
} catch (e) {
  note("STOPPED", { error: String(e.message ?? e) });
} finally {
  if (pid) {
    const st = await api("GET", `/projects/${pid}/state`);
    const costs = await api("GET", `/projects/${pid}/costs`);
    const out = { project_id: pid, budget_usd: BUDGET, cap_usd: CAP, estimated_spend_usd: st.estimated_spend_usd,
      run_status: st.current_run?.status, models: [...new Set(st.agents.map((a) => `${a.provider}/${a.model_id}`))],
      tasks: st.tasks.map((t) => ({ title: t.title, kind: t.kind, status: t.status })), log, console_errors: consoleErrors,
      usage_by_model: costs.by_model };
    fs.mkdirSync(path.join(ROOT, "docs/walkthrough-evidence"), { recursive: true });
    fs.writeFileSync(path.join(ROOT, "docs/walkthrough-evidence/real-walkthrough.json"), JSON.stringify(out, null, 2));
    console.log(`Done. Estimated spend $${st.estimated_spend_usd.toFixed(4)} (budget $${BUDGET}, cap $${CAP}). Run: ${st.current_run?.status}.`);
  }
  await browser.close();
}
