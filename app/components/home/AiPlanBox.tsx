"use client";

import type { FormEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BarChart3, Boxes, FileText, Megaphone, MessageCircle, Sparkles, Wallet, type LucideIcon } from "lucide-react";
import { saveProblem } from "@/app/lib/ai-problem";
import styles from "./AiPlanBox.module.css";

// The problems Pakistani businesses most often bring to a software company.
const problems: { icon: LucideIcon; label: string; text: string }[] = [
  { icon: MessageCircle, label: "WhatsApp orders", text: "We get hundreds of orders on WhatsApp every day and our staff type them into Excel by hand." },
  { icon: Boxes, label: "Stock and inventory", text: "We track stock in registers and Excel, so we never know exactly what is in the warehouse." },
  { icon: Wallet, label: "Payments and udhaar", text: "Customers buy on credit and we struggle to track and follow up on pending payments." },
  { icon: FileText, label: "Quotations and FBR invoices", text: "Making quotations and FBR sales tax invoices takes our team hours every day." },
  { icon: Megaphone, label: "Leads from ads", text: "We get leads from Facebook and Instagram ads but our sales team forgets to follow up." },
  { icon: BarChart3, label: "Owner's daily report", text: "As the owner I have no live view of sales, cash and expenses across our branches." },
];

const thinking = ["Reading your problem…", "Matching the right AI agents…", "Writing your plan…"];

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "plan"; steps: string[] }
  | { kind: "offline" }
  | { kind: "message"; text: string };

export function AiPlanBox() {
  const id = useId();
  const router = useRouter();
  const input = useRef<HTMLTextAreaElement>(null);
  const [problem, setProblem] = useState("");
  const [error, setError] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });
  const [stage, setStage] = useState(0);
  const [shown, setShown] = useState(0);
  const [hint, setHint] = useState(0);

  // Rotating example in the empty box, so visitors see what kind of problem to type.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setHint((value) => (value + 1) % problems.length), 3500);
    return () => window.clearInterval(timer);
  }, []);

  // While waiting: step through the "thinking" lines.
  useEffect(() => {
    if (state.kind !== "loading") return;
    const timer = window.setInterval(() => setStage((value) => Math.min(value + 1, thinking.length - 1)), 900);
    return () => window.clearInterval(timer);
  }, [state.kind]);

  // Reveal the plan one step at a time.
  useEffect(() => {
    if (state.kind !== "plan") return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setInterval(() => setShown((value) => {
      if (value >= state.steps.length) { window.clearInterval(timer); return value; }
      return instant ? state.steps.length : value + 1;
    }), instant ? 0 : 450);
    return () => window.clearInterval(timer);
  }, [state]);

  async function ask(text: string, website = "") {
    if (text.length < 10) { setError("Describe your problem in a sentence or two."); input.current?.focus(); return; }
    setError("");
    setStage(0);
    setShown(0);
    setState({ kind: "loading" });
    try {
      const response = await fetch("/api/ai-plan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ problem: text, website }) });
      const data = (await response.json()) as { steps?: string[]; fallback?: boolean; notBusiness?: boolean; error?: string };
      if (data.steps?.length) setState({ kind: "plan", steps: data.steps });
      else if (data.notBusiness) setState({ kind: "message", text: "I can only help with business problems. Tell me what slows your business down." });
      else if (data.error === "rate") setState({ kind: "message", text: "You've asked a few times already. Tell us about it directly and we'll reply personally." });
      else setState({ kind: "offline" });
    } catch {
      setState({ kind: "offline" });
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(problem.trim(), (new FormData(event.currentTarget).get("website") as string) ?? "");
  }

  function pick(text: string) {
    setProblem(text);
    void ask(text);
  }

  function toContact() {
    saveProblem(problem.trim());
    router.push("/contact#inquiry");
  }

  const busy = state.kind === "loading";

  return (
    <div className={styles.box}>
      <div className={styles.head}>
        <p className={styles.badge}><span className={styles.live} aria-hidden="true" />AI planner · online</p>
        <p className={styles.lang}>English, Urdu or Roman Urdu</p>
      </div>
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <label className={styles.label} htmlFor={`${id}-problem`}>What slows your business down?</label>
        <textarea
          ref={input}
          id={`${id}-problem`}
          className={styles.input}
          rows={3}
          maxLength={600}
          value={problem}
          placeholder={problems[hint].text}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={error ? true : undefined}
          onChange={(event) => { setProblem(event.target.value); if (error) setError(""); }}
        />
        <input className={styles.trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {error ? <p className={styles.error} id={`${id}-error`}>{error}</p> : null}
        <div className={styles.submitRow} data-wa-avoid>
          <button className={styles.submit} type="submit" disabled={busy}>
            <Sparkles aria-hidden="true" size={16} /> Get my AI plan <ArrowRight aria-hidden="true" size={16} />
          </button>
        </div>
      </form>

      <div className={styles.output} aria-live="polite">
        {busy ? (
          <div className={styles.thinking}>
            <span className={styles.dots} aria-hidden="true"><span /><span /><span /></span>
            {thinking[stage]}
          </div>
        ) : null}
        {state.kind === "plan" ? (
          <div className={styles.plan}>
            <p className={styles.planTitle}><Sparkles aria-hidden="true" size={15} /> Your AI plan</p>
            <ol className={styles.steps}>
              {state.steps.map((step, index) => <li key={step} className={index < shown ? styles.stepIn : styles.stepWait}>{step}</li>)}
            </ol>
            <div className={styles.planActions} data-wa-avoid>
              <button type="button" className={styles.book} onClick={toContact}>Book a 20-min call</button>
              <span className={styles.note}>AI-generated starting point. We confirm the details with you.</span>
            </div>
          </div>
        ) : null}
        {state.kind === "offline" || state.kind === "message" ? (
          <div className={styles.plan}>
            <p className={styles.offline}>{state.kind === "message" ? state.text : "Our AI planner is busy right now. Send us your problem and we'll reply personally."}</p>
            <div className={styles.planActions} data-wa-avoid>
              <button type="button" className={styles.book} onClick={toContact}>Send it to our team</button>
            </div>
          </div>
        ) : null}
      </div>

      <div className={styles.common}>
        <p className={styles.commonTitle}>Or pick a common problem</p>
        <ul className={styles.problems}>
          {problems.map(({ icon: Icon, label, text }) => (
            <li key={label}>
              <button type="button" className={styles.problem} onClick={() => pick(text)} disabled={busy}>
                <span className={styles.problemIcon}><Icon aria-hidden="true" size={16} /></span>
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
