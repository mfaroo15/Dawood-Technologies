"use client";

import { Activity, FileText, MessageCircle, Sparkles, UserCheck } from "lucide-react";
import { askEvent } from "@/app/components/home/AiPlanBox";
import styles from "./LeadBlocks.module.css";

// Agents we build for clients. Each card asks the planner on the same page for a plan tailored to that agent.
const agents = [
  { icon: MessageCircle, name: "Order agent", text: "Reads WhatsApp orders and enters the items, quantity, address and amount into your system.", ask: "I want an order agent that turns our WhatsApp orders into records in our system automatically." },
  { icon: FileText, name: "Quotation agent", text: "Prepares accurate quotations and invoices from your price list in minutes, ready for your approval.", ask: "I want a quotation agent that prepares quotations and invoices from our price list for our team to approve." },
  { icon: UserCheck, name: "Sales follow-up agent", text: "Follows up every enquiry and ad lead on WhatsApp and email, and tells your team who is ready to buy.", ask: "I want a sales follow-up agent so leads from our ads and enquiries are never forgotten." },
  { icon: Activity, name: "Operations monitor", text: "Watches stock, payments and daily numbers, and alerts you before something goes wrong.", ask: "I want an operations monitor that tracks stock, pending payments and daily sales and alerts me early." },
];

export function AgentCards() {
  return (
    <ul className={styles.agents}>
      {agents.map(({ icon: Icon, name, text, ask }) => (
        <li key={name} className={styles.agent}>
          <span className={styles.agentIcon}><Icon aria-hidden="true" size={22} /></span>
          <h3 className={styles.agentName}>{name}</h3>
          <p className={styles.agentText}>{text}</p>
          <button type="button" className={styles.agentAsk} onClick={() => window.dispatchEvent(new CustomEvent(askEvent, { detail: ask }))}>
            <Sparkles aria-hidden="true" size={15} /> Get a plan for this agent
          </button>
        </li>
      ))}
    </ul>
  );
}
