import Link from "next/link";
import { ArrowUpRight, Activity, FileText, MessageCircle, UserCheck } from "lucide-react";
import { Reveal } from "@/app/components/sections/Reveal";
import { AiPlanBox } from "./AiPlanBox";
import styles from "./HomeAgents.module.css";

const agents = [
  { icon: MessageCircle, name: "Order agent", text: "Turns WhatsApp orders into records in your system" },
  { icon: FileText, name: "Quotation agent", text: "Builds accurate quotes in minutes" },
  { icon: UserCheck, name: "Sales follow-up agent", text: "Makes sure no lead is forgotten" },
  { icon: Activity, name: "Operations monitor", text: "Alerts you before problems happen" },
];

// Only systems that are actually live. Each links to its case study or the live site.
const live = [
  { name: "Market alerts engine", status: "Running 24/7", href: "/work/psx-sharia-alerts" },
  { name: "Manufacturing ERP", status: "In daily use", href: "/work/rcc-pipe-manufacturer" },
  { name: "Trading operations system", status: "In daily use", href: "/work/commodities-trader" },
  { name: "Sitaray online store", status: "Live", href: "https://shopsitaray.com", external: true },
];

export function HomeAgents() {
  return (
    <section className={styles.section} id="ai-planner" aria-labelledby="agents-title">
      <Reveal className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.intro}>
            <p className={styles.kicker}>AI agents we deploy</p>
            <h2 className={styles.heading} id="agents-title">Workers that never sleep.</h2>
            <p className={styles.lead}>AI agents built for your business, connected to your data, and run by our team. Describe a problem and get a plan in seconds.</p>
          </div>
          <div className={styles.planBox}><AiPlanBox /></div>
        </div>
        <ul className={styles.grid}>
          {agents.map(({ icon: Icon, name, text }) => (
            <li key={name} className={styles.card}>
              <span className={styles.icon}><Icon aria-hidden="true" size={20} strokeWidth={2} /></span>
              <h3 className={styles.name}>{name}</h3>
              <p className={styles.text}>{text}</p>
            </li>
          ))}
        </ul>

        <div className={styles.live}>
          <p className={styles.liveTitle}><span className={styles.pulse} aria-hidden="true" />Live right now</p>
          <ul className={styles.liveList}>
            {live.map((item) => (
              <li key={item.name}>
                {item.external ? (
                  <a className={styles.liveRow} href={item.href} target="_blank" rel="noopener">
                    <span className={styles.liveName}><span className={styles.dot} aria-hidden="true" />{item.name}</span>
                    <span className={styles.liveStatus}>{item.status} <ArrowUpRight aria-hidden="true" size={14} /><span className="visually-hidden"> (opens in a new tab)</span></span>
                  </a>
                ) : (
                  <Link className={styles.liveRow} href={item.href}>
                    <span className={styles.liveName}><span className={styles.dot} aria-hidden="true" />{item.name}</span>
                    <span className={styles.liveStatus}>{item.status} <ArrowUpRight aria-hidden="true" size={14} /></span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
