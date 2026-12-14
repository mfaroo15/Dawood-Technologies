// Kept apart from site.ts because the header is a client component: importing from there would send all the service copy to the browser.
export const navLinks = [
  { href: "/services/ai-automation", label: "AI Agents" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Live Work" },
  { href: "/company", label: "About Us" },
  { href: "/careers", label: "Careers" },
];
