import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { WhatsAppButton } from "@/app/components/WhatsAppButton";
import "./globals.css";
import { contactEmail, contactPhone, foundingYear, linkedInUrl, siteUrl } from "@/app/data/site";
import { shareImage } from "@/app/lib/metadata";

const siteTitle = "Dawood Technologies | AI Agents & Automation for Businesses";
const siteDescription = "AI agents and automation for your orders, sales and operations, plus the ERP, CRM, apps and cloud they run on, built and run by our team.";

// Favicons come from the file conventions in this folder: favicon.ico, icon.png, icon.svg and apple-icon.png.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Dawood Technologies",
  },
  description: siteDescription,
  applicationName: "Dawood Technologies",
  creator: "Dawood Technologies",
  publisher: "Dawood Technologies",
  robots: {
    index: true,
    follow: true,
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Dawood Technologies",
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription, images: [shareImage] },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Dawood Technologies",
      alternateName: "Dawood Tech",
      url: `${siteUrl}/`,
      logo: { "@type": "ImageObject", url: `${siteUrl}/logo-square.png`, width: 512, height: 512 },
      description: "Dawood Technologies builds and runs AI agents, automation and the business systems behind them: ERP, CRM, apps, websites and cloud, with remote teams in Karachi and Dubai.",
      areaServed: "Worldwide",
      telephone: contactPhone.schema,
      email: contactEmail,
      foundingDate: String(foundingYear),
      sameAs: [linkedInUrl],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Dawood Technologies",
      alternateName: ["Dawood Tech", "dawoodtech.com"],
      url: `${siteUrl}/`,
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
