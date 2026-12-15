import type { Metadata } from "next";
import { MedicalBackdrop } from "@/components/landing/MedicalBackdrop";
import { Hero } from "@/components/landing/Hero";
import { FeatureGrid } from "@/components/landing/FeatureGrid";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { ProfileForm } from "@/components/landing/ProfileForm";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Tells search engines what this site is (a free web app for students), which can earn a richer search result.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any (web browser)",
  inLanguage: "en",
  audience: { "@type": "EducationalAudience", educationalRole: "student" },
  featureList: [
    "Daily study log and streaks",
    "NCERT chapter planner for Physics, Chemistry and Biology",
    "Exam-day countdown, stopwatch and focus timer",
    "Chapter-wise MCQ question bank with quiz mode",
  ],
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so nothing in the data could ever close the script tag early
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <MedicalBackdrop />
      <Hero />
      <FeatureGrid />
      <HowItWorks />
      <ProfileForm />
      <LandingFooter />
    </>
  );
}
