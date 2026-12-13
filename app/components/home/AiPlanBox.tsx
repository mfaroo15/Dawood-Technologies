"use client";

import type { FormEvent } from "react";
import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Sparkles } from "lucide-react";
import { saveProblem } from "@/app/lib/ai-problem";
import styles from "./AiPlanBox.module.css";

const examples = [
  { label: "WhatsApp orders", text: "We get hundreds of WhatsApp orders a day and type them into Excel by hand." },
  { label: "Slow quotations", text: "Our sales team takes two days to send a quotation to each client." },
  { label: "Stock running out", text: "We only find out an item is out of stock when a customer asks for it." },
];

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "plan"; steps: string[] }
  | { kind: "offline" }
  | { kind: "message"; text: string };

export function AiPlanBox() {
  const id = useId();
  const router = useRouter();
  const [problem, setProblem] = useState("");
  const [error, setError] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = problem.trim();
    if (text.length < 10) { setError("Describe your problem in a sentence or two."); return; }
    setError("");
    setState({ kind: "loading" });
    const website = (new FormData(event.currentTarget).get("website") as string) ?? "";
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

  function toContact() {
    saveProblem(problem.trim());
    router.push("/contact#inquiry");
  }

  return (
    <div className={styles.box}>
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <label className={styles.label} htmlFor={`${id}-problem`}>What slows your business down?</label>
        <textarea
          id={`${id}-problem`}
          className={styles.input}
          rows={3}
          maxLength={600}
          value={problem}
          placeholder="We get 200 WhatsApp orders a day and type them into Excel by hand"
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={error ? true : undefined}
          onChange={(event) => { setProblem(event.target.value); if (error) setError(""); }}
        />
        <input className={styles.trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {error ? <p className={styles.error} id={`${id}-error`}>{error}</p> : null}
        <div className={styles.row} data-wa-avoid>
          <ul className={styles.examples} aria-label="Examples">
            {examples.map((example) => (
              <li key={example.label}><button type="button" onClick={() => { setProblem(example.text); setError(""); }}>{example.label}</button></li>
            ))}
          </ul>
          <button className={styles.submit} type="submit" disabled={state.kind === "loading"}>
            Get my AI plan <ArrowRight aria-hidden="true" size={16} />
          </button>
        </div>
      </form>

      <div className={styles.output} aria-live="polite">
        {state.kind === "loading" ? (
          <p className={styles.thinking}><Loader2 aria-hidden="true" size={16} className={styles.spin} /> Thinking…</p>
        ) : null}
        {state.kind === "plan" ? (
          <div className={styles.plan}>
            <p className={styles.planTitle}><Sparkles aria-hidden="true" size={15} /> Your AI plan</p>
            <ol className={styles.steps}>{state.steps.map((step) => <li key={step}>{step}</li>)}</ol>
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
    </div>
  );
}
