import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import Header from "@/components/Header";
import SiteFooterGate from "@/components/SiteFooterGate";
import HideOnRoutes from "@/components/HideOnRoutes";
import LiveChatWidget from "@/components/LiveChatWidget";
import FloatingActions from "@/components/FloatingActions";
import SnowEffect from "@/components/SnowEffect";
import WhatsAppRegion from "@/components/WhatsAppRegion";
import "./globals.css";
import AnalyticsClickTracker from "@/components/AnalyticsClickTracker";
import { activeSocialLinks } from "@/data/socialLinks";
import { officePostalAddress, reviewsProfileUrl, salesPhone } from "@/data/businessInfo";
import LeadSourceTracker from "@/components/LeadSourceTracker";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import PageBreadcrumbSchema from "@/components/PageBreadcrumbSchema";

const siteUrl = "https://printypackaging.com";
const brandName = "Printy Packaging";
const brandEmail = "sales@printypackaging.com";
const organizationId = `${siteUrl}#organization`;
const websiteId = `${siteUrl}#website`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Printy Packaging | Custom Boxes, Rigid Boxes & Food Packaging",
    template: "%s | Printy Packaging",
  },
  description:
    "Printy Packaging provides premium custom boxes, rigid boxes, folding cartons, butter paper, paper bags, labels, stickers, food packaging and luxury printed packaging for USA, UK, Europe, UAE and worldwide brands.",
  applicationName: brandName,
  creator: brandName,
  publisher: brandName,
  openGraph: {
    title: "Printy Packaging | Premium Custom Printing & Packaging",
    description:
      "Premium custom boxes, rigid boxes, mailer boxes, folding cartons, food packaging, butter paper, paper bags, labels and stickers for USA, UK, Europe, UAE and worldwide brands.",
    type: "website",
    url: siteUrl,
    siteName: brandName,
    locale: "en_US",
    images: [
      {
        url: `${siteUrl}/images/products/mailer-boxes/mailer-boxes-hero-brand.webp`,
        width: 1448,
        height: 1086,
        alt: "Branded mailer boxes for ecommerce and retail packaging",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Printy Packaging | Premium Custom Printing & Packaging",
    description:
      "Premium custom boxes, rigid boxes, food packaging, paper bags, labels, stickers and luxury packaging for global brands.",
    images: [`${siteUrl}/images/products/mailer-boxes/mailer-boxes-hero-brand.webp`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07111F",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  // Real social profiles and the public reviews page
  const sameAs = [...activeSocialLinks.map((link) => link.url), reviewsProfileUrl].filter(Boolean);
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: brandName,
    alternateName: "Printy Packaging",
    url: siteUrl,
    logo: `${siteUrl}/logo-icon.svg`,
    email: brandEmail,
    ...(officePostalAddress ? { address: officePostalAddress } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    description:
      "Printy Packaging provides custom printed packaging boxes, rigid boxes, mailer boxes, folding cartons, food packaging, butter paper, paper bags, labels, stickers and luxury packaging for USA, UK, Europe, UAE and worldwide brands.",
    areaServed: [
      {
        "@type": "Country",
        name: "United States",
      },
      {
        "@type": "Country",
        name: "United Kingdom",
      },
      {
        "@type": "Place",
        name: "Europe",
      },
      {
        "@type": "Country",
        name: "United Arab Emirates",
      },
      {
        "@type": "Place",
        name: "Worldwide",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: brandEmail,
        contactType: "sales",
        areaServed: ["US", "GB", "EU", "AE"],
        availableLanguage: ["English"],
      },
      ...(salesPhone.tel
        ? [{ "@type": "ContactPoint", telephone: salesPhone.tel, contactType: "sales", areaServed: ["US"], availableLanguage: ["English"] }]
        : []),
    ],
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Packaging Boxes",
          description:
            "Custom printed packaging boxes with material, size, printing and finishing support.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Rigid Boxes",
          description:
            "Luxury rigid boxes for premium product packaging, gifts, cosmetics, perfumes and retail brands.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mailer Boxes",
          description:
            "Custom mailer boxes for ecommerce, subscription, shipping and retail packaging.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Folding Cartons",
          description:
            "Custom folding cartons for retail, food, cosmetic and healthcare packaging.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Food Packaging",
          description:
            "Custom food packaging, butter paper, paper bags and material guidance for printed food packaging.",
        },
      },
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: brandName,
    alternateName: "Printy Packaging",
    url: siteUrl,
    publisher: {
      "@id": organizationId,
    },
  };

  return (
    <html lang="en">
      <body className="bg-slate-950 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />

        {/* The only place the header is added. Pages must not add their own:
            the path is not reliable while a page is rebuilt on the server,
            which once showed the header twice. Printy Studio has its own. */}
        <HideOnRoutes routes={["/design-services"]}>
          <Header />
        </HideOnRoutes>
        {children}
        <HideOnRoutes routes={["/design-services"]}>
          <SiteFooterGate />
        </HideOnRoutes>
        <LiveChatWidget />
        <FloatingActions />
        <SnowEffect />
        <WhatsAppRegion />
        <AnalyticsClickTracker />
        <LeadSourceTracker />
        <PageBreadcrumbSchema />
        <ExitIntentPopup />
        <AnalyticsConsent />
      </body>
    </html>
  );
}
