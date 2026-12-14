import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BreadcrumbStructuredData } from "@/app/components/BreadcrumbStructuredData";
import { SitarayLockup } from "@/app/components/brand/SitarayLogo";
import { CtaBand } from "@/app/components/sections/CtaBand";
import { PageHero } from "@/app/components/sections/PageHero";
import { Reveal } from "@/app/components/sections/Reveal";
import typography from "@/app/components/sections/typography.module.css";
import { caseStudyCta, caseStudyNote, caseStudyStatus, caseStudySupport, type CaseStudy } from "@/app/data/case-studies";
import { createPageMetadata } from "@/app/lib/metadata";
import { CaseStudyVisual } from "./CaseStudyVisual";
import { StatusLine } from "./WorkBits";
import styles from "./CaseStudyPage.module.css";

export function caseStudyMetadata(study: CaseStudy) {
  return createPageMetadata({ title: study.metaTitle, description: study.metaDescription, path: `/work/${study.slug}` });
}

// Shared layout for the business case studies. Uses only the facts in app/data/case-studies.
export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const breadcrumb = [{ name: "Home", path: "/" }, { name: "Live Work", path: "/work" }, { name: study.title, path: `/work/${study.slug}` }] as const;
  return (
    <main id="main-content">
      <BreadcrumbStructuredData items={[...breadcrumb]} />
      <PageHero breadcrumb={breadcrumb} eyebrow={study.label} title={study.title} />

      <section className={typography.lightSection} aria-labelledby="overview-title">
        <Reveal className={`container ${styles.overview}`}>
          <div>
            {study.client === "Sitaray" && (
              <p className={styles.clientMark}><SitarayLockup className={styles.lockup} markClassName={styles.mark} wordClassName={styles.word} /></p>
            )}
            <h2 className={styles.heading} id="overview-title">Overview</h2>
            <p className={styles.text}>{study.text}</p>
            <StatusLine>{study.status ?? caseStudyStatus}</StatusLine>
            {study.external && (
              <a className={styles.external} href={study.external.href} target="_blank" rel="noopener">{study.external.label} <ArrowUpRight aria-hidden="true" size={18} /><span className="visually-hidden"> (opens in a new tab)</span></a>
            )}
          </div>
          <figure className={styles.figure}>
            <div className={styles.visual}><CaseStudyVisual visual={study.visual} size="page" /></div>
            <figcaption className={styles.caption}>{study.note ?? caseStudyNote}</figcaption>
          </figure>
        </Reveal>
      </section>

      <section className={typography.tintedSection} aria-labelledby="built-title">
        <Reveal className="container">
          <h2 className={styles.heading} id="built-title">What we built</h2>
          <ul className={styles.built}>
            {study.built.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Reveal>
      </section>

      {study.gallery && (
        <section className={typography.lightSection} aria-labelledby="gallery-title">
          <Reveal className="container">
            <h2 className={styles.heading} id="gallery-title">The collection, online</h2>
            <ul className={styles.gallery}>
              {study.gallery.map((photo) => (
                <li key={photo.src} className={styles.galleryItem}>
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 639px) 50vw, (max-width: 1023px) 25vw, 300px" className={styles.galleryPhoto} />
                </li>
              ))}
            </ul>
            {study.note && <p className={styles.caption}>{study.note}</p>}
          </Reveal>
        </section>
      )}

      <section className={study.gallery ? typography.tintedSection : typography.lightSection} aria-labelledby="support-title">
        <Reveal className="container">
          <h2 className={styles.heading} id="support-title">How we support it</h2>
          <p className={styles.text}>{study.support ?? caseStudySupport}</p>
        </Reveal>
      </section>

      <CtaBand heading={caseStudyCta.heading} text={caseStudyCta.text} button={{ label: "Contact us", href: "/contact" }} />
    </main>
  );
}
