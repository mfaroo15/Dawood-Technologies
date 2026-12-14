import { Bell, Check, LineChart, Lock, type LucideIcon } from "lucide-react";

export type CaseStudySlug = "sitaray" | "rcc-pipe-manufacturer" | "commodities-trader";

export type CaseStudy = {
  slug: CaseStudySlug;
  label: string;
  title: string;
  text: string;
  chips: string[];
  /** "What it runs": the day-to-day work the system now handles. Kept factual. */
  runs: string;
  /** Listed under "What we built" on the case study page. */
  built: string[];
  visual: "blue" | "green" | "store";
  metaTitle: string;
  metaDescription: string;
  /** Named client studies only. Anonymized studies use the shared status, support and note below. */
  client?: string;
  featured?: boolean;
  status?: string;
  support?: string;
  note?: string;
  external?: { href: string; label: string };
  gallery?: { src: string; alt: string }[];
};

// Sitaray is named with the client's permission. The other two are anonymized: their pages name neither business.
export const caseStudies: CaseStudy[] = [
  {
    slug: "sitaray",
    client: "Sitaray",
    featured: true,
    label: "E-commerce · Karachi",
    title: "Shopify online store for Sitaray, a Karachi clothing brand",
    text: "We designed and built Sitaray's online store on Shopify: a custom theme with an editorial look, shop-by-shade collections, product pages with sizes, and a checkout set up for cash on delivery, bank transfer and QR payments.",
    chips: ["Shopify", "Custom theme", "E-commerce", "Responsive", "Payments setup"],
    runs: "Online orders, COD, bank transfer and QR payments, delivery and exchanges, 24/7",
    built: ["Custom Shopify theme", "Homepage and lookbook", "Shop by shade", "Collections", "Product pages with sizes", "Custom orders page", "Cart and checkout", "COD, bank transfer and QR", "Delivery and exchange settings", "Store handover and admin setup"],
    visual: "store",
    status: "Live at shopsitaray.com",
    support: "The store is owned and run by Sitaray. We stay on as their web partner and keep improving the store as the brand grows.",
    note: "Product photography by Sitaray.",
    external: { href: "https://shopsitaray.com", label: "Visit shopsitaray.com" },
    gallery: [
      { src: "/work/sitaray/group.webp", alt: "A group wearing Sitaray co-ords in matching shades on a lawn" },
      { src: "/work/sitaray/lime.webp", alt: "Sitaray co-ord set in a pale lime shade" },
      { src: "/work/sitaray/coral.webp", alt: "Sitaray kurti and trousers in coral" },
      { src: "/work/sitaray/tags.webp", alt: "Sitaray swing tags on black and olive garments" },
    ],
    metaTitle: "Sitaray Shopify Store Case Study",
    metaDescription: "How we designed and built Sitaray's Shopify store in Karachi: a custom theme, shop-by-shade collections, product pages with sizes and COD, bank transfer and QR checkout.",
  },
  {
    slug: "rcc-pipe-manufacturer",
    label: "Manufacturing · Karachi",
    title: "ERP, CRM and website for an RCC pipe manufacturer",
    text: "We built the company's website and the systems that run its day-to-day operations: products, inventory, customer records and enquiry handling, all in one place.",
    chips: ["Website", "ERP", "CRM", "Inventory", "Enquiry management"],
    runs: "Orders, stock, customer records and enquiries, tracked in one system every day",
    built: ["Website", "ERP", "CRM", "Products", "Inventory", "Customer records", "Enquiry management"],
    visual: "blue",
    metaTitle: "RCC Pipe Manufacturer Case Study",
    metaDescription: "How we built and run the website, ERP and CRM for an RCC pipe manufacturer in Karachi: products, inventory, customer records and enquiries.",
  },
  {
    slug: "commodities-trader",
    label: "Trading · Karachi",
    title: "Website and operations system for an agricultural commodities trader",
    text: "A public website plus an internal system to manage products, stock, customer accounts, enquiries and records, all in one place.",
    chips: ["Website", "ERP", "CRM", "Inventory", "Records"],
    runs: "Products, stock, customer accounts and records in one system, every day",
    built: ["Website", "ERP", "CRM", "Products", "Stock", "Customer accounts", "Enquiries", "Records"],
    visual: "green",
    metaTitle: "Commodities Trader Case Study",
    metaDescription: "How we built and run the website and operations system for an agricultural commodities trader in Karachi: products, stock, customer accounts and records.",
  },
];

export const caseStudyStatus = "In use daily · run and supported by our team";
export const caseStudySupport = "Our team runs, maintains and improves the systems as the business grows.";
export const caseStudyNote = "Business names withheld. Screens shown are illustrative.";
/** Shown under the grid on /work, where named and anonymized studies sit together. */
export const caseStudyGridNote = "Manufacturing and trading business names withheld; their screens are illustrative.";

export function getCaseStudy(slug: CaseStudySlug): CaseStudy {
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) throw new Error(`Unknown case study: ${slug}`);
  return study;
}
export const caseStudyCta = {
  heading: "Want something like this built for your business?",
  text: "Share what you want to build and we'll show you how we'd approach it.",
};

export const psx = {
  name: "PSX Sharia Alerts",
  badge: "Live · Running 24/7",
  tagline: "Shariah-compliant stock alerts for the Pakistan Stock Exchange",
  text: "A mobile alerts service for busy investors. Set the price you want to buy or sell at, and get notified as the stock gets closer, so you never miss an opportunity.",
  problem: "Investors who only buy Shariah-compliant stocks have to watch prices all day and check compliance by hand.",
  points: [
    { icon: Check, text: "300+ Shariah-compliant stocks from the official KMI All Share list" },
    { icon: Bell, text: "Buy, sell and dual alerts with 10%, 5% and 2% early warnings" },
    { icon: LineChart, text: "Live KSE-100 and KMI-30 with morning, midday and closing reports" },
    { icon: Lock, text: "Invite-only: private watchlists and per-user time zones" },
  ] satisfies { icon: LucideIcon; text: string }[],
  chips: ["Automation", "Mobile notifications", "Cloud-hosted", "Real-time monitoring", "Scheduled reporting"],
  steps: ["Set your target", "We monitor the market", "You get notified"],
  technology: ["Automation", "Cloud-hosted", "Real-time monitoring", "Scheduled reporting"],
  disclaimer: "Market information only, not investment advice. Not affiliated with or endorsed by Pakistan Stock Exchange Limited.",
};
