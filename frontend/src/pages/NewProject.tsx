import { useMutation } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, type DiscoveryView } from "../api";
import { useBootstrap } from "../hooks";
import { Button, ErrorText } from "../ui";

/** Step 1: "What would you like your team to work on?" - free text, optional files and template. */
export function NewProjectPage() {
  const boot = useBootstrap();
  const nav = useNavigate();
  const [text, setText] = useState("");
  const [tpl, setTpl] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [stage, setStage] = useState("");
  const [how, setHow] = useState(false);
  const howRef = useRef<HTMLDetailsElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const providers = (boot.data?.providers ?? []).filter((p) => p.status === "valid");
  const realAI = providers.some((p) => p.provider !== "scripted-test");
  const start = useMutation({
    mutationFn: async () => {
      setStage("Creating your project…");
      const v = await api.post<DiscoveryView>("/discovery", { text: text.trim(), template_key: tpl });
      for (const f of files) {
        setStage(`Uploading ${f.name}…`);
        await api.upload(`/projects/${v.project.id}/files`, f);
      }
      setStage(`${v.pm?.display_name ?? "Your project manager"} is reading your idea…`);
      await api.post(`/projects/${v.project.id}/discovery/turn`, {});
      return v.project.id;
    },
    onSuccess: (pid) => nav(`/new/${pid}`),
    onSettled: () => setStage(""),
  });
  const templates = (boot.data?.templates ?? []).filter((t) => t.key !== "custom");
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 py-4 sm:py-8">
      <div className="text-center">
        <h1 className="text-2xl font-semibold sm:text-3xl">Turn an idea into a project, with your own AI team.</h1>
        <p className="mt-2 text-muted">Describe what you're building. AgentOffice helps define the work, assemble specialists,
          and deliver results you can review.</p>
        <button type="button" onClick={() => { setHow(true); setTimeout(() => howRef.current?.scrollIntoView?.({ behavior: "smooth", block: "start" }), 0); }}
          className="mt-2 text-sm text-accent underline">See how it works</button>
      </div>
      <ol aria-label="How it works" className="grid gap-2 text-sm sm:grid-cols-3">
        {JOURNEY.map((j, i) => (
          <li key={j.title} className="rounded-lg border border-line bg-panel p-3">
            <span className="font-medium"><span aria-hidden className="mr-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs text-accentInk">{i + 1}</span>{j.title}</span>
            <span className="mt-1 block text-xs text-muted">{j.text}</span>
          </li>
        ))}
      </ol>
      {boot.data && !realAI && (boot.data.test_provider_enabled ? (
        <div role="status" className="rounded-lg border border-warn/40 bg-warn/10 p-3 text-sm">
          Test mode: no AI provider is connected, so a scripted test provider (deterministic, not AI) plays the project manager
          and the team. <Link to="/settings" className="font-medium text-accent underline">Connect Anthropic or OpenAI</Link> to work with real AI.
        </div>
      ) : (
        <div role="status" className="rounded-lg border border-warn/40 bg-warn/10 p-3 text-sm">
          No AI provider is connected yet, so the project manager can't ask clarifying questions. You can still start: the brief
          will be prefilled from your text (not by AI) for you to complete. <Link to="/settings" className="font-medium text-accent underline">Connect Anthropic or OpenAI</Link>.
        </div>
      ))}
      <form className="rounded-xl border border-line bg-panel p-3 shadow-sm focus-within:outline focus-within:outline-2 focus-within:outline-accent"
        onSubmit={(e) => { e.preventDefault(); if (text.trim().length >= 3) start.mutate(); }}>
        <label htmlFor="idea" className="sr-only">Describe your project</label>
        <textarea id="idea" autoFocus value={text} onChange={(e) => setText(e.target.value)} rows={6}
          onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && text.trim().length >= 3) start.mutate(); }}
          placeholder="e.g. Build a simple travel planning web app where friends can suggest activities, vote, and generate a shared itinerary."
          className="w-full resize-y bg-transparent p-2 text-base text-ink outline-none placeholder:text-muted" />
        {files.length > 0 && (
          <ul className="mb-2 flex flex-wrap gap-2 px-2 text-xs" aria-label="Attached files">
            {files.map((f) => (
              <li key={f.name} className="flex items-center gap-1 rounded-full border border-line bg-panel2 px-2 py-0.5">
                {f.name}<button type="button" aria-label={`Remove ${f.name}`} className="text-muted hover:text-ink" onClick={() => setFiles(files.filter((x) => x !== f))}>✕</button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-1 pt-2">
          <div className="flex items-center gap-2">
            <input ref={fileRef} type="file" multiple className="hidden" aria-label="Attach files"
              accept=".txt,.md,.pdf,.docx,.csv,.json,.py,.js,.ts,.tsx,.html,.css"
              onChange={(e) => { setFiles([...files, ...Array.from(e.target.files ?? [])]); e.target.value = ""; }} />
            <Button type="button" variant="ghost" onClick={() => fileRef.current?.click()}>📎 Attach files</Button>
            <span className="hidden text-xs text-muted sm:inline">Optional: briefs, notes, data</span>
          </div>
          <Button variant="primary" disabled={start.isPending || text.trim().length < 3}>{start.isPending ? "Starting…" : "Plan my project"}</Button>
        </div>
      </form>
      <p className="-mt-2 text-center text-xs text-muted">
        Next, your project manager asks a few questions and drafts a brief. No work starts until you approve the team and plan.
        AI calls use your own API key and are billed by your provider; you set a project budget before work begins.
      </p>
      {stage && <p role="status" className="text-center text-sm text-muted">{stage}</p>}
      <ErrorText error={start.error} />
      <div>
        <p className="mb-2 text-center text-xs text-muted">Not sure how to phrase it? Start from an example (optional)</p>
        <div className="flex flex-wrap justify-center gap-2">
          {templates.map((t) => (
            <button key={t.key} type="button" aria-pressed={tpl === t.key} title={t.description}
              onClick={() => { setTpl(tpl === t.key ? null : t.key); if (!text.trim() && t.example_objective) setText(t.example_objective); }}
              className={`rounded-full border px-3 py-1 text-sm ${tpl === t.key ? "border-accent bg-accent/10" : "border-line hover:bg-panel2"}`}>
              {t.name}
            </button>
          ))}
        </div>
      </div>
      <details ref={howRef} open={how} onToggle={(e) => setHow((e.target as HTMLDetailsElement).open)}
        className="rounded-lg border border-line bg-panel p-3 text-sm">
        <summary className="cursor-pointer font-medium">How AgentOffice works</summary>
        <div className="mt-3 space-y-4">
          {HOW.map((h) => (
            <figure key={h.img} className="space-y-1.5">
              <img src={h.img} alt={h.alt} loading="lazy" className="w-full rounded-md border border-line" />
              <figcaption><span className="font-medium">{h.title}.</span> <span className="text-muted">{h.text}</span></figcaption>
            </figure>
          ))}
          <p className="text-xs text-muted">Screenshots are from a recorded test project run with AgentOffice's scripted test provider
            (deterministic, not AI), so you can see real application screens without any cost. With your own key, the same
            screens show your AI team's actual work. <a className="text-accent underline" target="_blank" rel="noreferrer"
            href="https://github.com/niloyfaiyaz/AgentOffice/blob/main/docs/PRODUCT_WALKTHROUGH.md">Full walkthrough</a></p>
        </div>
      </details>
    </div>
  );
}

const JOURNEY = [
  { title: "Describe your idea", text: "Your AI project manager asks only what matters and drafts a brief you can edit." },
  { title: "Review your team and plan", text: "AI proposes specialists, models and a work plan. Customize anything, then approve." },
  { title: "Manage the work", text: "Watch the team in the office, answer questions, and receive reviewed deliverables." },
];

const HOW = [
  { img: "/how-it-works/review.png", title: "One review before anything runs", alt: "Setup review showing requirements, team and models, budget, and the proposed work plan",
    text: "Requirements, team, models, budget and the work plan on one screen. Work starts only when you click Approve & Start Project." },
  { img: "/how-it-works/office.png", title: "Your team in a pixel-art office", alt: "The project office with agents at their desks and a list of what each agent is doing",
    text: "Each agent has a distinct job. The office and the list beside it show who is working, who is waiting on a teammate, and who needs you." },
  { img: "/how-it-works/agent.png", title: "Inspect any agent", alt: "An agent's side panel showing its current task, what it is waiting for, and a Message button",
    text: "Click an agent to see its current task, what it's waiting for, its latest output and cost, and to message it directly." },
  { img: "/how-it-works/handover.png", title: "Reviewed deliverables", alt: "The delivery summary with deliverables, requirement coverage, QA results and accept or revise actions",
    text: "A QA agent reviews the work; you get versioned deliverables, a delivery summary, and accept, revise or export." },
];
