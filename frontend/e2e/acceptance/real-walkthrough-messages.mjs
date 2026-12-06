// Re-captures step 8 (project messages) of the real-AI walkthrough for an existing project: sends a
// question and a change-like message to the PM through the UI, waits for each real reply, and saves
// docs/images/walkthrough/08-messages.png. Two short PM replies (well under $0.01). Token never printed.
//   PID=<project id> node frontend/e2e/acceptance/real-walkthrough-messages.mjs
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const BASE = process.env.BASE_URL ?? "http://127.0.0.1:8765";
const PID = process.env.PID;
const TOKEN = fs.readFileSync(path.join(ROOT, "data/api-token"), "utf8").trim();
const H = { Authorization: `Bearer ${TOKEN}` };
const msgs = async () => (await (await fetch(`${BASE}/api/projects/${PID}/messages?channel=client`, { headers: H })).json());

const browser = await chromium.launch({ headless: true, executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
await page.goto(`${BASE}/api/auth/session?token=${encodeURIComponent(TOKEN)}`);
await page.goto(`${BASE}/p/${PID}/messages/team`);
const state = await (await fetch(`${BASE}/api/projects/${PID}/state`, { headers: H })).json();
const pm = state.agents.find((a) => a.is_orchestrator).display_name;
const box = page.getByLabel(`Message ${pm}`);
const have = (await msgs()).length;
const send = async (text, expected) => {
  await box.fill(text);
  await box.press("Enter");
  for (let i = 0; i < 60 && (await msgs()).length < expected; i++) await page.waitForTimeout(1000);
  await page.waitForTimeout(1500);
};
if (!(await msgs()).some((m) => m.sender === "user" && /what will I get first/.test(m.content)))
  await send("What has the team delivered so far, and what will I get first?", have + 2);
const now = (await msgs()).length;
await send("Actually, it should target families planning holidays instead of friends.", now + 2);
await page.getByRole("button", { name: "Record as a change request" }).waitFor({ timeout: 10_000 }).catch(() => {});
await page.screenshot({ path: path.join(ROOT, "docs/images/walkthrough/08-messages.png") });
const after = await msgs();
console.log(JSON.stringify(after.map((m) => ({ sender: m.sender, intent: m.intent, suggestion: m.data?.suggestion?.intent ?? null, text: m.content.slice(0, 160) })), null, 1));
await browser.close();
