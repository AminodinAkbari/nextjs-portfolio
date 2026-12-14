import { Metadata } from "next";
import Script from "next/script";

import { HomePageContent } from "@/components/home/home-page-content";
import { siteConfig } from "@/config/site";
import { getServerLanguage } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/translations";

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage();
  const t = getDictionary(language);

  return {
    title: t.pages.home.metadata.title,
    description: t.pages.home.metadata.description,
    alternates: {
      canonical: siteConfig.url,
    },
  };
}

export default function IndexPage() {
  // Structured data for personal portfolio
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.authorName,
    url: siteConfig.url,
    image: siteConfig.ogImage,
    jobTitle: "Backend-first Full-Stack Developer",
    sameAs: [siteConfig.links.github, siteConfig.links.twitter],
  };

  // Structured data for website as a software application (template)
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Next.js Portfolio Template",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: siteConfig.authorName,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <Script
        id="schema-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Script
        id="schema-software"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <HomePageContent />
    </>
  );
}
