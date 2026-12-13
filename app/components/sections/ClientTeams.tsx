import { MapPin } from "lucide-react";
import { SitarayLockup } from "@/app/components/brand/SitarayLogo";
import styles from "./ClientTeams.module.css";

// Client names are text wordmarks in the site's heading font. Sitaray shows its own mark (we designed its store).
const clients = [
  { name: "Yay Nuts", sector: "E‑commerce snack brand", city: "New York", tone: "yayNuts", logo: false },
  { name: "Synergico", sector: "Energy and petroleum", city: "Karachi", tone: "synergico", logo: false },
  { name: "National Foods", sector: "Food manufacturer", city: "Karachi", tone: "nationalFoods", logo: false },
  { name: "Sitaray", sector: "Fashion e‑commerce brand", city: "Karachi", tone: "sitaray", logo: true },
] as const;

function ClientPanel() {
  return (
    <ul className={styles.panel}>
      {clients.map((client) => (
        <li key={client.name} className={styles.cell}>
          {client.logo ? (
            <p className={`${styles.name} ${styles.logoName} ${styles[client.tone]}`}>
              <SitarayLockup className={styles.lockup} markClassName={styles.mark} wordClassName={styles.word} />
            </p>
          ) : (
            <p className={`${styles.name} ${styles[client.tone]}`}>{client.name}</p>
          )}
          <p className={styles.sector}>{client.sector}</p>
          <p className={styles.pill}>
            <MapPin aria-hidden="true" size={14} strokeWidth={2} className={styles.pin} />
            <span className="visually-hidden">Location: </span>
            {client.city}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** "Teams we've worked with". Use "full" as a page section and "compact" inside another section. */
export function ClientTeams({ variant = "full" }: { variant?: "full" | "compact" }) {
  if (variant === "compact") {
    return (
      <section className={styles.compact} aria-labelledby="client-teams-label">
        <p className={styles.compactLabel} id="client-teams-label">Teams we&apos;ve worked with</p>
        <ClientPanel />
      </section>
    );
  }

  return (
    <section className={styles.full} aria-labelledby="client-teams-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Teams we&apos;ve worked with</p>
          <h2 className={styles.heading} id="client-teams-title">Trusted by teams from New York to Karachi.</h2>
          <p className={styles.text}>Web development, user experience and internal management systems for brands that run at scale.</p>
        </div>
        <ClientPanel />
      </div>
    </section>
  );
}
