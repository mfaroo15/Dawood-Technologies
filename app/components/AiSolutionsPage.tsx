import Link from "next/link";
import { ArrowRight, Bot, ChartColumn, Compass, LifeBuoy, Plug, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { AgentCards } from "@/app/components/ai/AgentCards";
import { AiPlannerSection } from "@/app/components/ai/AiPlannerSection";
import lead from "@/app/components/ai/LeadBlocks.module.css";
import { BreadcrumbStructuredData } from "@/app/components/BreadcrumbStructuredData";
import { PlatformLogos } from "@/app/components/PlatformLogos";
import { CtaBand } from "@/app/components/sections/CtaBand";
import { IconTiles } from "@/app/components/sections/IconTiles";
import { PageHero } from "@/app/components/sections/PageHero";
import { Reveal } from "@/app/components/sections/Reveal";
import { ServiceDetails } from "@/app/components/sections/ServiceDetails";
import typography from "@/app/components/sections/typography.module.css";
import { aiApplications, aiServiceAreas } from "@/app/data/ai-solutions";
import { capabilities } from "@/app/data/site";
import styles from "./AiSolutionsPage.module.css";

const areaIcons = [Compass, Sparkles, Bot, Workflow, Plug, ChartColumn, ShieldCheck, LifeBuoy];

const useCases = [
  { title: "Enquiries", text: "Answer and route customer enquiries automatically, around the clock." },
  { title: "Documents", text: "Read invoices, orders and forms and enter the data for you." },
  { title: "Reporting", text: "Ask questions about your business data in plain language." },
];

const relatedServices = [
  { label: "Software & Application Development", href: "/services/application-development" },
  { label: "Enterprise & ERP", href: "/services/enterprise-erp" },
  { label: "Data Services", href: "/services/data-services" },
  { label: "Managed Technology", href: "/services/managed-technology" },
];

const breadcrumb = [{ name: "Home", path: "/" }, { name: "AI Agents", path: "/services/ai-automation" }] as const;

const howItWorks = [
  { title: "Tell us the problem", text: "Describe it to our AI planner or on a call. We map where an agent saves the most time." },
  { title: "We build and connect", text: "We build the agent around your process and connect it to WhatsApp, your system and your data." },
  { title: "We run and improve it", text: "We monitor it every day, fix issues and improve it each month as your business grows." },
];

const pills = [
  { id: "agents", label: "AI agents" },
  { id: "ai-planner", label: "Free AI plan" },
  { id: "how-it-works", label: "How it works" },
  { id: "capabilities", label: "Capabilities" },
  { id: "use-cases", label: "Use cases" },
  { id: "applications", label: "Applications" },
  { id: "responsible-ai", label: "Responsible AI" },
  { id: "platforms", label: "Platforms" },
];

export function AiSolutionsPage() {
  const aiService = capabilities.find((item) => item.slug === "ai-automation")!;

  return (
    <main id="main-content">
      <BreadcrumbStructuredData items={[...breadcrumb]} />
      <PageHero
        breadcrumb={breadcrumb}
        eyebrow="AI agents"
        title="AI agents for the work your team repeats every day."
        lead="We build AI agents that take orders, prepare quotations, follow up leads and watch your operations, connected to your WhatsApp, systems and data, then run them for you."
        pills={pills}
        buttons={[{ label: "Get your free AI plan", href: "#ai-planner" }, { label: "Book a 30-minute call", href: "/contact", variant: "secondary" }]}
      />

      <section id="agents" className={typography.lightSection} aria-labelledby="ai-agents-title">
        <Reveal className="container">
          <p className={typography.kicker}>AI agents we build</p>
          <h2 className={typography.heading} id="ai-agents-title">Pick an agent. Get a plan for your business.</h2>
          <p className={typography.intro}>Each agent is built around your own process. Tap one to see how it would work for you.</p>
          <AgentCards />
        </Reveal>
      </section>

      <AiPlannerSection tinted heading="Describe your problem. Get your AI plan." lead="Type it in your own words, or tap an agent above. The planner answers in seconds, and our team takes it from there." />

      <section id="how-it-works" className={typography.lightSection} aria-labelledby="ai-how-title">
        <Reveal className="container">
          <p className={typography.kicker}>How it works</p>
          <h2 className={typography.heading} id="ai-how-title">From problem to working agent in three steps.</h2>
          <ol className={lead.steps}>
            {howItWorks.map((step) => (
              <li key={step.title} className={lead.step}>
                <h3 className={lead.stepTitle}>{step.title}</h3>
                <p className={lead.stepText}>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className={lead.managed}>
            <div>
              <h3 className={lead.managedTitle}>Managed AI, every month</h3>
              <p className={lead.managedText}>You use the agent. We keep it running and make it better.</p>
              <ul className={lead.managedList}>
                <li>Daily monitoring</li>
                <li>Fixes and updates</li>
                <li>Monthly improvements</li>
                <li>One team to call</li>
              </ul>
            </div>
            <Link className={lead.groupCta} href="/contact">Ask about managed AI <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </Reveal>
      </section>

      <section id="capabilities" className={typography.lightSection} aria-labelledby="ai-scope-title">
        <Reveal className="container">
          <p className={typography.kicker}>Capabilities</p>
          <h2 className={typography.heading} id="ai-scope-title">Explore our AI capabilities.</h2>
          <p className={typography.intro}>From strategy and application development to automation, integration and governance, explore how AI can support different business needs.</p>
          <IconTiles items={aiServiceAreas.map((area, index) => ({ title: area.title, text: area.summary, icon: areaIcons[index] }))} />
        </Reveal>
      </section>

      <section id="use-cases" className={typography.darkSection} aria-labelledby="ai-usecases-title">
        <Reveal className="container">
          <p className={typography.kickerOnDark}>Use cases</p>
          <h2 className={`${typography.heading} ${styles.spacedHeading}`} id="ai-usecases-title">Where businesses start with AI.</h2>
          <ul className={styles.useCases}>
            {useCases.map((item) => (
              <li key={item.title} className={styles.useCase}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section id="applications" className={typography.tintedSection} aria-labelledby="ai-applications-title">
        <Reveal className="container">
          <p className={typography.kicker}>Possible applications</p>
          <h2 className={typography.heading} id="ai-applications-title">Where AI fits into everyday operations.</h2>
          <p className={typography.intro}>Examples to evaluate against your own processes and data.</p>
          <IconTiles columns={3} items={aiApplications} />
        </Reveal>
      </section>

      <section id="responsible-ai" className={typography.lightSection} aria-labelledby="ai-responsible-title">
        <Reveal className={`container ${styles.split}`}>
          <div>
            <p className={typography.kicker}>Responsible implementation</p>
            <h2 className={typography.heading} id="ai-responsible-title">Control is part of the solution.</h2>
          </div>
          <div className={styles.prose}>
            <p>Before a workflow goes into use, its boundaries need to be clear: what information it may access, what it may do and which decisions remain with people. Validation and security considerations belong in implementation planning, alongside the application&apos;s functional requirements.</p>
            <p>Agree who reviews outputs, who approves changes and who takes responsibility when a result needs investigation. Keep a way to escalate exceptions and revisit the controls as the system, its data or its use changes.</p>
          </div>
        </Reveal>
      </section>

      <ServiceDetails whoFor={aiService.whoFor} outcomes={aiService.outcomes} industries={aiService.industries} faqs={aiService.faqs} />

      <section id="platforms" className={typography.lightSection} aria-labelledby="ai-technology-title">
        <Reveal className={`container ${styles.split}`}>
          <div>
            <p className={typography.kicker}>Technology &amp; integration</p>
            <h2 className={typography.heading} id="ai-technology-title">Fit the technology to the environment.</h2>
            <p className={styles.prose}>Selection starts with the existing application environment, information requirements and operating constraints.</p>
          </div>
          <div>
            <PlatformLogos names={aiService.platforms} />
            <h3 className={styles.subheading}>Related services</h3>
            <p className={styles.prose}>AI work connects with the applications, data and support that surround it.</p>
            <ul className={styles.related}>
              {relatedServices.map((item) => <li key={item.href}><Link href={item.href}>{item.label} <ArrowRight size={16} aria-hidden="true" /></Link></li>)}
            </ul>
          </div>
        </Reveal>
      </section>

      <CtaBand heading="Start with one agent." text="Book a 30-minute call. We'll show you where an AI agent saves your team the most time." button={{ label: "Book a 30-minute call", href: "/contact" }} />
    </main>
  );
}
