import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

// Records the product walkthrough from AUTHENTIC application states: a real project driven through
// the real UI, API, worker and database on the isolated test server. Model calls are answered by the
// SCRIPTED test provider (deterministic, not AI) and the screens say so.
// Run with:  CAPTURE=1 npx playwright test e2e/capture.spec.ts   (CAPTURE_PUBLIC=1 also refreshes the
// in-app "How it works" images, which normally come from the real-AI walkthrough)
// Without CAPTURE=1 the same journey runs as a check and no files are written.
const CAPTURE = process.env.CAPTURE === "1";
const HERE = path.dirname(fileURLToPath(import.meta.url));
// Scripted screenshots go to their own folder so they never mix with the real-AI walkthrough
// (docs/images/walkthrough, recorded by e2e/acceptance/real-walkthrough.mjs).
const DOCS = path.resolve(HERE, "../../docs/images/walkthrough-scripted");
const PUBLIC = path.resolve(HERE, "../public/how-it-works");
const IDEA = "Build a simple trip planning web app where friends can suggest activities, vote on them, and generate a shared itinerary.";

test.use({ viewport: { width: 1280, height: 800 }, video: CAPTURE ? { mode: "on", size: { width: 1280, height: 800 } } : "off" });

async function shot(page: Page, name: string, opts: { fullPage?: boolean; public?: string } = {}) {
  if (!CAPTURE) return;
  await page.waitForTimeout(400);
  fs.mkdirSync(DOCS, { recursive: true });
  await page.screenshot({ path: path.join(DOCS, `${name}.png`), fullPage: !!opts.fullPage });
  if (opts.public && process.env.CAPTURE_PUBLIC === "1") {
    fs.mkdirSync(PUBLIC, { recursive: true });
    await page.screenshot({ path: path.join(PUBLIC, `${opts.public}.png`) });
  }
}

const state = async (r: APIRequestContext, pid: string) => (await r.get(`/api/projects/${pid}/state`)).json();

test("walkthrough: idea → clarify → brief → team → approve → office → agent → messages → question → deliverables", async ({ page, request }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

  // 1. Describe the project
  await page.goto("/new");
  await expect(page.getByRole("heading", { name: "Turn an idea into a project, with your own AI team." })).toBeVisible();
  await expect(page.getByRole("button", { name: "Product Requirements" })).toBeVisible(); // settings and templates loaded
  await page.getByLabel("Describe your project").fill(IDEA);
  await shot(page, "01-describe", { fullPage: true });
  await page.getByRole("button", { name: "Plan my project" }).click();
  await expect(page).toHaveURL(/\/new\/[0-9a-f-]{36}$/, { timeout: 20_000 });
  const pid = page.url().split("/").pop()!;

  // 2. Clarifying questions
  await expect(page.getByText("Who will use it first?")).toBeVisible();
  await shot(page, "02-clarify");
  await page.getByRole("button", { name: "Just my friends" }).click();
  await expect(page.getByText(/that's enough to draft the plan/)).toBeVisible({ timeout: 20_000 });

  // 3. Generated, editable brief
  await page.getByLabel("Project name").fill("TripVote");
  await shot(page, "03-brief", { fullPage: true });
  await page.getByRole("button", { name: "Confirm brief & choose team" }).click();

  // 4. Recommended team and models
  await expect(page.getByRole("heading", { name: "Recommended team" })).toBeVisible({ timeout: 20_000 });
  await shot(page, "04-team", { fullPage: true });
  await page.getByRole("button", { name: "Accept team" }).click();
  await page.getByRole("button", { name: /for the work plan/ }).click();

  // 5. One review, then approve the plan
  await expect(page.getByText("Work plan — edit assignments or remove tasks")).toBeVisible({ timeout: 30_000 });
  await page.getByLabel("Project budget (USD)").fill("1");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByRole("button", { name: "Approve & Start Project" })).toBeEnabled();
  await shot(page, "05-review", { public: "review" });
  await shot(page, "05-review-full", { fullPage: true });
  await page.getByRole("button", { name: "Approve & Start Project" }).click();

  // 6. Enter the office
  await expect(page).toHaveURL(new RegExp(`/p/${pid}$`), { timeout: 20_000 });
  await expect(page.getByRole("button", { name: /Dev, Developer: Waiting for Archie/ })).toBeVisible({ timeout: 30_000 });
  await page.waitForTimeout(2500); // let characters walk to their recorded positions
  await shot(page, "06-overview");
  await page.getByRole("img", { name: /Pixel-art office/ }).scrollIntoViewIfNeeded();
  await shot(page, "06-office", { public: "office" });

  // 7. Inspect an agent
  await page.getByRole("button", { name: /Dev, Developer/ }).click();
  await expect(page.getByRole("dialog").getByText(/Waiting for Archie/).first()).toBeVisible();
  await shot(page, "07-agent", { public: "agent" });
  await page.keyboard.press("Escape");

  // 8. Project messages: a question, and a change-like message that is only suggested
  await page.getByRole("link", { name: /^Messages/ }).click();
  await page.getByLabel("Message Pat").fill("When will the first draft be ready?");
  await page.getByLabel("Message Pat").press("Enter");
  await expect(page.getByText("Scripted reply (test provider, not AI): noted.").first()).toBeVisible({ timeout: 15_000 });
  await page.getByLabel("Message Pat").fill("Actually it should target families instead");
  await page.getByLabel("Message Pat").press("Enter");
  await expect(page.getByRole("button", { name: "Record as a change request" })).toBeVisible({ timeout: 15_000 });
  await shot(page, "08-messages");
  await page.getByRole("button", { name: "No, it was just a message" }).click();

  // 9. Resolve the blocker: answer Archie's question in Archie's thread
  await page.getByRole("button", { name: /Archie Software Architect/ }).click();
  await expect(page.getByText("Which customer segment should we prioritize first?").first()).toBeVisible();
  await shot(page, "09-question");
  await page.getByLabel("Message Archie").fill("Friend groups first.");
  await page.getByLabel("Message Archie").press("Enter");
  await expect(page.getByText(/Answer recorded for/)).toBeVisible({ timeout: 15_000 });
  await expect.poll(async () => (await state(request, pid)).current_run.status, { timeout: 60_000 }).toBe("completed");

  // 10. Deliverables, QA findings and handover
  await page.getByRole("link", { name: "Deliverables" }).first().click();
  await page.getByRole("button", { name: /Developer deliverable/ }).first().click();
  await expect(page.getByText(/QA/).first()).toBeVisible();
  await shot(page, "10-deliverables", { fullPage: true });
  await page.getByRole("link", { name: "Office & overview" }).click();
  await expect(page.getByRole("heading", { name: "Delivery summary" })).toBeVisible();
  await page.getByRole("heading", { name: "Delivery summary" }).scrollIntoViewIfNeeded();
  await shot(page, "11-handover", { public: "handover" });
  await page.getByRole("link", { name: /^Inbox/ }).click();
  await expect(page.getByText("Deliverable awaiting acceptance")).toBeVisible({ timeout: 20_000 });
  await shot(page, "12-inbox");

  // Smaller viewport: no horizontal overflow in the main project views.
  await page.setViewportSize({ width: 390, height: 844 });
  for (const tab of ["", "/messages", "/plan", "/deliverables", "/team"]) {
    await page.goto(`/p/${pid}${tab}`);
    await page.waitForLoadState("networkidle");
    if (process.env.DEBUG_OVERFLOW) console.log(tab, JSON.stringify(await page.evaluate(() => [...document.querySelectorAll("body *")]
      .filter((e) => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1 && !e.closest(".overflow-x-auto,.overflow-auto"))
      .slice(0, 6).map((e) => `${e.tagName}.${(e as HTMLElement).className.toString().slice(0, 60)} :: ${(e.textContent ?? "").slice(0, 40)}`))));
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), tab || "overview").toBeLessThanOrEqual(0);
  }
  await page.goto(`/p/${pid}`);
  await shot(page, "13-phone-overview");
  await page.goto("/new");
  await shot(page, "14-phone-new-project");

  expect(errors).toEqual([]);
});
