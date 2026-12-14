import { AiPlanBox } from "@/app/components/home/AiPlanBox";
import { Reveal } from "@/app/components/sections/Reveal";
import styles from "./AiPlannerSection.module.css";

/** The AI planner chat as its own page section, for pages other than the homepage. */
export function AiPlannerSection({ kicker = "Free AI plan", heading, lead, tinted = false }: { kicker?: string; heading: string; lead: string; tinted?: boolean }) {
  return (
    <section className={`${styles.section} ${tinted ? styles.tinted : ""}`} id="ai-planner" aria-labelledby="ai-planner-title">
      <Reveal className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 className={styles.heading} id="ai-planner-title">{heading}</h2>
          <p className={styles.lead}>{lead}</p>
          <ul className={styles.points}>
            <li>Answers in seconds, in English, Urdu or Roman Urdu</li>
            <li>Send the plan to our team on WhatsApp in one tap</li>
            <li>No sign-up and no cost</li>
          </ul>
        </div>
        <div className={styles.box}><AiPlanBox /></div>
      </Reveal>
    </section>
  );
}
