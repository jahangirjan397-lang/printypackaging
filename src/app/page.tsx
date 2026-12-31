import type { Metadata } from "next";
import Header from "../components/Header";
import Hero from "../components/Hero";
import StatsBar from "../components/StatsBar";
import BrandTypesStrip from "../components/BrandTypesStrip";
import FeaturedProducts from "../components/FeaturedProducts";
import PremiumPackagingShowcase from "../components/PremiumPackagingShowcase";
import OrderProcessSection from "../components/OrderProcessSection";
import IndustryBuyerSection from "../components/IndustryBuyerSection";
import PaymentMethodsSection from "../components/PaymentMethodsSection";
import { paymentMethodsVerified } from "@/data/businessInfo";
import QuoteSection from "../components/QuoteSection";
import BoxFinder from "../components/BoxFinder";
import CustomerReviewsSection from "../components/CustomerReviewsSection";
import WhoMakesSection from "../components/WhoMakesSection";
import HomeSeoGuide from "../components/HomeSeoGuide";
import FAQ from "../components/FAQ";

export const metadata: Metadata = {
  title: { absolute: "Custom Packaging Boxes with Logo | Printy Packaging" },
  description:
    "Order custom printed boxes with your logo in any quantity, with no minimum order. Free dieline and proof, a price in 10–15 minutes, and delivery in 10–15 days.",
  alternates: {
    canonical: "https://printypackaging.com",
  },
  openGraph: {
    title: "Custom Packaging Boxes with Logo | Printy Packaging",
    description:
      "Order custom printed boxes with your logo in any quantity, with no minimum order. Free dieline and proof, a price in 10–15 minutes, and delivery in 10–15 days.",
    url: "https://printypackaging.com",
    type: "website",
    images: [
      {
        url: "https://printypackaging.com/images/products/mailer-boxes/mailer-boxes-hero-brand.webp",
        width: 1448,
        height: 1086,
        alt: "Printy Packaging branded mailer boxes for ecommerce and retail brands",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Packaging Boxes with Logo | Printy Packaging",
    description:
      "Order custom printed boxes with your logo in any quantity, with no minimum order. Free dieline and proof, a price in 10–15 minutes, and delivery in 10–15 days.",
    images: ["https://printypackaging.com/images/products/mailer-boxes/mailer-boxes-hero-brand.webp"],
  },
};

// Rebuild the page at most once an hour, so the New Year slide comes and goes
// on its own dates without a deploy
export const revalidate = 3600;

// The picture says 2027, so a new one is needed for the next New Year
function isNewYearSeason() {
  const now = Date.now();
  return now >= Date.parse("2026-12-26T00:00:00Z") && now < Date.parse("2027-01-16T00:00:00Z");
}

export default function Home() {
  return (
    <>
      <Header />
      <Hero newYear={isNewYearSeason()} />
      <BrandTypesStrip />
      <StatsBar />
      <FeaturedProducts />
      <BoxFinder />
      <PremiumPackagingShowcase />
      <OrderProcessSection />
      <IndustryBuyerSection />
      <WhoMakesSection />
      <CustomerReviewsSection />
      <HomeSeoGuide />
      <FAQ />
      <QuoteSection />
      {paymentMethodsVerified && <PaymentMethodsSection />}
    </>
  );
}
