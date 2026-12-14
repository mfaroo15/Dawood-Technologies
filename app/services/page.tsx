import { BreadcrumbStructuredData } from "@/app/components/BreadcrumbStructuredData";
import { CtaBand } from "@/app/components/sections/CtaBand";
import { EngagementModels } from "@/app/components/sections/EngagementModels";
import { Faq } from "@/app/components/sections/Faq";
import { PageHero } from "@/app/components/sections/PageHero";
import { Reveal } from "@/app/components/sections/Reveal";
import typography from "@/app/components/sections/typography.module.css";
import Link from "next/link";
import { ArrowRight, ChevronRight, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { AiPlannerSection } from "@/app/components/ai/AiPlannerSection";
import lead from "@/app/components/ai/LeadBlocks.module.css";
import { capabilities } from "@/app/data/site";
import { createPageMetadata } from "@/app/lib/metadata";
import styles from "./services.module.css";

export const metadata = createPageMetadata({ title: "AI Agents, Automation & Software Services | Dawood Technologies", description: "AI agents and automation, the ERP, CRM, apps and websites they run on, and a team that runs both. Get a free AI plan for your business in seconds.", path: "/services" });

// The ten service pages, grouped. Every existing service page and link stays.
const groups = [
  { icon: Sparkles, title: "AI agents and automation", text: "Agents that take orders, prepare quotations, follow up leads and watch your operations, built around your business and connected to your data.", slugs: ["ai-automation", "technology-consulting"], cta: { label: "See the AI agents we build", href: "/services/ai-automation" } },
  { icon: Layers, title: "The systems they run on", text: "The software your agents and your team work in every day: ERP and CRM, custom apps, websites, online stores and reporting.", slugs: ["enterprise-erp", "application-development", "data-services", "product-design-mvp"], cta: { label: "Discuss your system", href: "/contact" } },
  { icon: ShieldCheck, title: "We run it for you", text: "Hosting, security, testing and monthly support, so your AI and systems keep working after launch.", slugs: ["managed-technology", "cloud-devops", "cybersecurity", "quality-assurance"], cta: { label: "Ask about monthly support", href: "/contact" } },
];

const breadcrumb = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }] as const;

const pills = [
  { id: "services", label: "Services" },
  { id: "ai-planner", label: "Free AI plan" },
  { id: "engagement-models", label: "Engagement models" },
  { id: "faq", label: "FAQ" },
];

export default function ServicesPage() {
  return (
    <main id="main-content">
      <BreadcrumbStructuredData items={[...breadcrumb]} />
      <PageHero
        breadcrumb={breadcrumb}
        title="AI agents, the systems they run on, and a team that runs both."
        lead="Start with one business problem. We show you the AI plan, build it, and keep it running."
        pills={pills}
        buttons={[{ label: "Get your free AI plan", href: "#ai-planner" }, { label: "Book a 30-minute call", href: "/contact", variant: "secondary" }]}
      />

      <section id="services" className={typography.lightSection} aria-labelledby="services-title">
        <Reveal className="container">
          <p className={typography.kicker}>What we do</p>
          <h2 className={typography.heading} id="services-title">Three things, one accountable team.</h2>
          <p className={typography.intro}>Use one or combine all three. Every project starts with the business problem, not the technology.</p>
          <ul className={lead.groups}>
            {groups.map(({ icon: Icon, title, text, slugs, cta }, index) => (
              <li key={title} className={`${lead.group} ${index === 0 ? lead.lead : ""}`}>
                <div>
                  <p className={lead.groupNumber}>0{index + 1}</p>
                  <span className={lead.groupIcon}><Icon aria-hidden="true" size={24} /></span>
                  <h3 className={lead.groupTitle}>{title}</h3>
                  <p className={lead.groupText}>{text}</p>
                  <Link className={lead.groupCta} href={cta.href}>{cta.label} <ArrowRight aria-hidden="true" size={16} /></Link>
                </div>
                <ul className={lead.serviceList}>
                  {slugs.map((slug) => {
                    const service = capabilities.find((item) => item.slug === slug)!;
                    return (
                      <li key={slug}>
                        <Link className={lead.serviceLink} href={`/services/${slug}`}>
                          <span><span className={lead.serviceName}>{service.title}</span><span className={lead.serviceTag}>{service.tagline}</span></span>
                          <ChevronRight aria-hidden="true" size={18} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <AiPlannerSection tinted heading="Not sure where to start? Describe your problem." lead="Our AI planner suggests how agents and software could solve it, in seconds. Then our team takes it from there." />

      <EngagementModels />

      <section id="faq" className={typography.tintedSection} aria-labelledby="faq-title">
        <Reveal className={`container ${styles.split}`}>
          <div>
            <p className={typography.kicker}>FAQ</p>
            <h2 className={typography.heading} id="faq-title">Common questions.</h2>
          </div>
          <Faq />
        </Reveal>
      </section>

      <CtaBand heading="Bring us one business problem." text="Book a 30-minute call and leave with a clear plan for where AI and software fit." button={{ label: "Book a 30-minute call", href: "/contact" }} />
    </main>
  );
}
