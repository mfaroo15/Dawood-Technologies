import { Mail, Phone } from "lucide-react";
import { BreadcrumbStructuredData } from "@/app/components/BreadcrumbStructuredData";
import BookingCalendar from "@/app/components/BookingCalendar";
import { ClientTeams } from "@/app/components/sections/ClientTeams";
import { PageHero } from "@/app/components/sections/PageHero";
import { Reveal } from "@/app/components/sections/Reveal";
import { SecurityTrust } from "@/app/components/sections/SecurityTrust";
import typography from "@/app/components/sections/typography.module.css";
import { ContactForm } from "@/app/contact/ContactForm";
import { GlobalPresence } from "@/app/contact/GlobalPresence";
import { contactEmail, contactPhone, contactServiceOptions } from "@/app/data/site";
import { createPageMetadata } from "@/app/lib/metadata";
import styles from "./contact.module.css";

export const metadata = createPageMetadata({
  title: "Contact Dawood Technologies | IT Consulting & Support",
  description: "Contact Dawood Technologies to discuss IT consulting, business systems, cloud infrastructure, software development, or technology solutions.",
  path: "/contact",
});

const breadcrumb = [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }] as const;

export default function ContactPage() {
  return (
    <main id="main-content">
      <BreadcrumbStructuredData items={[...breadcrumb]} />
      <PageHero
        breadcrumb={breadcrumb}
        title="Let's talk."
        lead="Tell us about your organization and what you're looking to build. We reply within one business day."
        buttons={[{ label: "Book a call", href: "#booking" }, { label: "Send an inquiry", href: "#inquiry", variant: "secondary" }]}
      />

      {/* The Cal.com embed sizes itself from its container, so this section is not animated. */}
      <section id="booking" className={typography.lightSection} aria-labelledby="booking-title">
        <div className="container">
          <p className={typography.kicker}>Book a call</p>
          <h2 className={typography.heading} id="booking-title">Schedule an introduction call.</h2>
          <p className={typography.intro}>Pick a time that works for you. We&apos;ll meet on Microsoft Teams for 30 minutes to understand your business and what you&apos;re building.</p>
          <div className="booking-calendar" data-wa-avoid>
            <BookingCalendar />
          </div>
        </div>
      </section>

      <section id="inquiry" className={typography.tintedSection} aria-labelledby="inquiry-title">
        <Reveal className="container">
          <p className={typography.kicker}>Send an inquiry</p>
          <h2 className={`${typography.heading} ${styles.spacedHeading}`} id="inquiry-title">Prefer to write?</h2>
          <div className={styles.layout}>
            <ContactForm serviceOptions={contactServiceOptions} />

            <div className={styles.aside}>
              <div>
                <h3 className={styles.cardTitle}>Contact information</h3>
                <a className={styles.contactLink} href={contactPhone.href}>
                  <span className={styles.icon}><Phone aria-hidden="true" size={24} strokeWidth={1.75} /></span>
                  <span><span className={styles.label}>Phone</span>{contactPhone.display}</span>
                </a>
                <a className={styles.contactLink} href={`mailto:${contactEmail}`}>
                  <span className={styles.icon}><Mail aria-hidden="true" size={24} strokeWidth={1.75} /></span>
                  <span><span className={styles.label}>Email</span>{contactEmail}</span>
                </a>
              </div>
              <SecurityTrust variant="compact" />
            </div>
          </div>
          <ClientTeams variant="compact" />
        </Reveal>
      </section>

      <section id="where-our-team-works" className={typography.lightSection} aria-labelledby="teams-title">
        <Reveal className="container">
          <p className={typography.kicker}>Where our team works</p>
          <h2 className={typography.heading} id="teams-title">Karachi and Dubai.</h2>
          <p className={typography.intro}>A remote team across Karachi and Dubai, working with clients worldwide.</p>
          <GlobalPresence />
        </Reveal>
      </section>
    </main>
  );
}
