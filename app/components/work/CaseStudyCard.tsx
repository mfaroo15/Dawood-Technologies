import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudyStatus, type CaseStudy } from "@/app/data/case-studies";
import { CaseStudyVisual } from "./CaseStudyVisual";
import { Chips, StatusLine } from "./WorkBits";
import styles from "./CaseStudyCard.module.css";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className={`${styles.card} ${study.featured ? styles.featured : ""}`}>
      <div className={styles.media}><CaseStudyVisual visual={study.visual} size={study.featured ? "featured" : "card"} /></div>
      <div className={styles.body}>
        <p className={styles.label}>{study.label}</p>
        <h3 className={styles.title}>{study.title}</h3>
        <p className={styles.text}>{study.text}</p>
        <p className={styles.runs}><span className={styles.runsLabel}>What it runs:</span> {study.runs}</p>
        <Chips items={study.chips} />
        <div className={styles.footer}>
          <StatusLine>{study.status ?? caseStudyStatus}</StatusLine>
          <div className={styles.links}>
            {study.external && (
              <a className={styles.external} href={study.external.href} target="_blank" rel="noopener">{study.external.label} <ArrowUpRight aria-hidden="true" size={16} /><span className="visually-hidden"> (opens in a new tab)</span></a>
            )}
            <Link className={styles.link} href={`/work/${study.slug}`}>Read case study<span className="visually-hidden">: {study.title}</span> <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
      </div>
    </article>
  );
}
