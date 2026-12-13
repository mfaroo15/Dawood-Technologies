import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/app/components/ButtonLink";
import { AiPlanBox } from "@/app/components/home/AiPlanBox";
import { AiSpotlight } from "@/app/components/home/AiSpotlight";
import { HomeAgents } from "@/app/components/home/HomeAgents";
import { HomeExplore } from "@/app/components/home/HomeExplore";
import { HomeIntegrations } from "@/app/components/home/HomeIntegrations";
import { HomeServices } from "@/app/components/home/HomeServices";
import { TechStrip } from "@/app/components/home/TechStrip";
import { HeroVideo } from "@/app/components/home/HeroVideo";
import { ClientTeams } from "@/app/components/sections/ClientTeams";
import { CtaBand } from "@/app/components/sections/CtaBand";
import { createPageMetadata } from "@/app/lib/metadata";
import styles from "./home.module.css";

const homeDescription = "Dawood Technologies deploys AI agents and automation into your orders, sales and operations, builds the custom software, ERP and websites behind them, and runs it all for you.";

export const metadata: Metadata = {
  ...createPageMetadata({ title: "Dawood Technologies | AI Agents, Automation & Custom Software", description: homeDescription, path: "/" }),
  title: { absolute: "Dawood Technologies | AI Agents, Automation & Custom Software" },
};

export default function Home() {
  return <main id="main-content" className={styles.home}>
    <section className={`${styles.hero} ${styles.tinted}`} aria-labelledby="home-title">
      <HeroVideo />
      <div className={styles.heroOverlay} aria-hidden="true" />
      <div className={`container ${styles.heroContent}`}>
        <div className={styles.heroCopy}>
          <p className={`kicker ${styles.label}`}><span className={styles.labelDot} aria-hidden="true" />AI operations partner</p>
          <h1 className={styles.heroHeading} id="home-title">Your business, running on AI.</h1>
          <p className={styles.heroDescription}>We deploy AI agents into your orders, sales and operations, build the software around them, then run it all for you every day.</p>
          <div className={styles.actions} data-wa-avoid="children">
            <ButtonLink href="/contact" variant="primary">Book a consultation <ArrowUpRight size={17} aria-hidden="true" /></ButtonLink>
            <ButtonLink href="/work" variant="secondary">See live work <ArrowUpRight size={17} aria-hidden="true" /></ButtonLink>
          </div>
        </div>
        <div className={styles.heroBox}>
          <AiPlanBox />
        </div>
      </div>
    </section>

    <HomeAgents />

    <ClientTeams />

    <TechStrip />

    <HomeServices />
    <HomeIntegrations />

    <AiSpotlight />
    <HomeExplore />

    <CtaBand heading="We build it. We run it. Monthly." text="Monitoring, fixes and new improvements every month, so your AI and systems keep working. Start with a 30-minute call." button={{ label: "Book a consultation", href: "/contact" }} />
  </main>;
}
