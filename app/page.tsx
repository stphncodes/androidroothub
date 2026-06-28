import { Hero } from "@/components/home/hero";
import { PopularDevices } from "@/components/home/popular-devices";
import { HowItWorks } from "@/components/home/how-it-works";
import { LatestGuides } from "@/components/home/latest-guides";
import { SafetyWarnings } from "@/components/home/safety-warnings";
import { FaqSection } from "@/components/home/faq-section";
import { CtaBand } from "@/components/home/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/lib/data/faqs";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.slice(0, 6).map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const siteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/root?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <JsonLd data={siteLd} />
      <JsonLd data={faqLd} />
      <Hero />
      <PopularDevices />
      <HowItWorks />
      <LatestGuides />
      <SafetyWarnings />
      <FaqSection items={faqs.slice(0, 6)} />
      <CtaBand />
    </>
  );
}
