"use client";

import type { FormEvent, KeyboardEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp, BarChart3, MessageSquareText, Boxes, FileText, Megaphone, MessageCircle, Sparkles, Wallet, type LucideIcon } from "lucide-react";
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

/** Other parts of the page (agent cards) can ask the planner a question: dispatch this event with the text. */
export const askEvent = "dt:ask-ai-planner";
const whatsappNumber = "923323132729";

function whatsappLink(problem: string, steps: string[]) {
  const plan = steps.length ? `\n\nThe AI plan I got:\n${steps.map((step, index) => `${index + 1}. ${step}`).join("\n")}` : "";
  const text = `Hi Dawood Technologies, I used the AI planner on your website.\n\nMy problem: ${problem}${plan}\n\nCan we discuss this?`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

const thinking = ["Reading your problem…", "Matching the right AI agents…", "Writing your plan…"];

type Reply =
  | { kind: "loading" }
  | { kind: "plan"; steps: string[] }
  | { kind: "offline" }
  | { kind: "message"; text: string };

export function AiPlanBox() {
  const id = useId();
  const router = useRouter();
  const input = useRef<HTMLTextAreaElement>(null);
  const [draft, setDraft] = useState("");
  const [asked, setAsked] = useState("");
  const [error, setError] = useState("");
  const [reply, setReply] = useState<Reply | null>(null);
  const [stage, setStage] = useState(0);
  const [shown, setShown] = useState(0);
  const [hint, setHint] = useState(0);

  // Rotating example in the empty message bar, so visitors see they can type their own problem.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setHint((value) => (value + 1) % problems.length), 3500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (reply?.kind !== "loading") return;
    const timer = window.setInterval(() => setStage((value) => Math.min(value + 1, thinking.length - 1)), 900);
    return () => window.clearInterval(timer);
  }, [reply?.kind]);

  // Reveal the plan one step at a time, as if it is being written.
  useEffect(() => {
    if (reply?.kind !== "plan") return;
    const total = reply.steps.length;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setInterval(() => setShown((value) => {
      if (value >= total) { window.clearInterval(timer); return value; }
      return instant ? total : value + 1;
    }), instant ? 0 : 450);
    return () => window.clearInterval(timer);
  }, [reply]);

  // Questions sent from elsewhere on the page, for example "Get a plan for this agent".
  useEffect(() => {
    const onAsk = (event: Event) => {
      const text = (event as CustomEvent<string>).detail;
      if (typeof text !== "string") return;
      (document.getElementById("ai-planner") ?? input.current?.closest("[data-ai-planner]"))?.scrollIntoView({ behavior: "smooth", block: "start" });
      void ask(text);
    };
    window.addEventListener(askEvent, onAsk);
    return () => window.removeEventListener(askEvent, onAsk);
  });

  async function ask(text: string, website = "") {
    if (text.length < 10) { setError("Describe your problem in a sentence or two."); input.current?.focus(); return; }
    setError("");
    setAsked(text);
    setDraft("");
    setStage(0);
    setShown(0);
    setReply({ kind: "loading" });
    try {
      const response = await fetch("/api/ai-plan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ problem: text, website }) });
      const data = (await response.json()) as { steps?: string[]; notBusiness?: boolean; error?: string };
      if (data.steps?.length) setReply({ kind: "plan", steps: data.steps });
      else if (data.notBusiness) setReply({ kind: "message", text: "I can only help with business problems. Tell me what slows your business down." });
      else if (data.error === "rate") setReply({ kind: "message", text: "You've asked a few times already. Send it to our team and we'll reply personally." });
      else setReply({ kind: "offline" });
    } catch {
      setReply({ kind: "offline" });
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(draft.trim(), (new FormData(event.currentTarget).get("website") as string) ?? "");
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  function toContact() {
    saveProblem(asked);
    router.push("/contact#inquiry");
  }

  const busy = reply?.kind === "loading";

  return (
    <div className={styles.frame} data-ai-planner>
      <div className={styles.box}>
        <div className={styles.head}>
          <span className={styles.avatar} aria-hidden="true"><Sparkles size={18} /></span>
          <div className={styles.who}>
            <p className={styles.name}>Dawood AI planner</p>
            <p className={styles.status}><span className={styles.live} aria-hidden="true" />Online · English, Urdu or Roman Urdu</p>
          </div>
        </div>

        <div className={styles.chat} aria-live="polite">
          <div className={styles.botRow}>
            <p className={styles.bot}>Assalam o Alaikum! Tell me what slows your business down, and I&apos;ll write you an AI plan in seconds.</p>
          </div>

          {!reply ? (
            <ul className={styles.chips} aria-label="Common problems" data-wa-avoid>
              {problems.map(({ icon: Icon, label, text }) => (
                <li key={label}>
                  <button type="button" className={styles.chip} onClick={() => void ask(text)}>
                    <Icon aria-hidden="true" size={15} /> {label}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          {reply ? <div className={styles.userRow}><p className={styles.user}>{asked}</p></div> : null}

          {busy ? (
            <div className={styles.botRow}>
              <p className={styles.bot}><span className={styles.dots} aria-hidden="true"><span /><span /><span /></span> {thinking[stage]}</p>
            </div>
          ) : null}

          {reply?.kind === "plan" ? (
            <div className={styles.botRow}>
              <div className={`${styles.bot} ${styles.plan}`}>
                <p className={styles.planTitle}><Sparkles aria-hidden="true" size={15} /> Your AI plan</p>
                <ol className={styles.steps}>
                  {reply.steps.map((step, index) => <li key={step} className={index < shown ? styles.stepIn : styles.stepWait}>{step}</li>)}
                </ol>
                <div className={styles.actions}>
                  <button type="button" className={styles.book} onClick={toContact}>Book a 30-minute call</button>
                  <a className={styles.whatsapp} href={whatsappLink(asked, reply.steps)} target="_blank" rel="noopener noreferrer"><MessageSquareText aria-hidden="true" size={16} /> Discuss on WhatsApp<span className="visually-hidden"> (opens WhatsApp)</span></a>
                  <button type="button" className={styles.again} onClick={() => { setReply(null); input.current?.focus(); }}>Ask another</button>
                </div>
                <p className={styles.note}>AI-generated starting point. We confirm the details with you.</p>
              </div>
            </div>
          ) : null}

          {reply?.kind === "offline" || reply?.kind === "message" ? (
            <div className={styles.botRow}>
              <div className={styles.bot}>
                <p className={styles.botText}>{reply.kind === "message" ? reply.text : "I'm busy right now. Send your problem to our team and they'll reply personally."}</p>
                <div className={styles.actions}>
                  <button type="button" className={styles.book} onClick={toContact}>Send it to our team</button>
                  <a className={styles.whatsapp} href={whatsappLink(asked, [])} target="_blank" rel="noopener noreferrer"><MessageSquareText aria-hidden="true" size={16} /> Send on WhatsApp<span className="visually-hidden"> (opens WhatsApp)</span></a>
                  <button type="button" className={styles.again} onClick={() => setReply(null)}>Try again</button>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <form className={styles.composer} onSubmit={onSubmit} noValidate data-wa-avoid>
          <label className="visually-hidden" htmlFor={`${id}-problem`}>Describe what slows your business down</label>
          <textarea
            ref={input}
            id={`${id}-problem`}
            className={styles.input}
            rows={2}
            maxLength={600}
            value={draft}
            placeholder={`Type your problem… e.g. ${problems[hint].label}`}
            aria-describedby={error ? `${id}-error` : undefined}
            aria-invalid={error ? true : undefined}
            onChange={(event) => { setDraft(event.target.value); if (error) setError(""); }}
            onKeyDown={onKeyDown}
          />
          <input className={styles.trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className={styles.send} type="submit" disabled={busy} aria-label="Get my AI plan">
            <ArrowUp aria-hidden="true" size={20} strokeWidth={2.5} />
          </button>
        </form>
        {error ? <p className={styles.error} id={`${id}-error`}>{error}</p> : null}
      </div>
    </div>
  );
}
