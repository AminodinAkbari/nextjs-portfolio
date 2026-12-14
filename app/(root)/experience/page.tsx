import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import Timeline from "@/components/experience/timeline";
import { experiences } from "@/config/experience";
import { siteConfig } from "@/config/site";
import { getServerLanguage } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/translations";

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage();
  const t = getDictionary(language);

  return {
    title: t.pages.experience.metadata.title,
    description: t.pages.experience.metadata.description,
    keywords: [
      "experience timeline",
      "professional experience",
      "software developer experience",
      "developer portfolio",
      "work experience",
    ],
    alternates: {
      canonical: `${siteConfig.url}/experience`,
    },
  };
}

export default function ExperiencePage() {
  return (
    <PageContainer pageKey="experience">
      <Timeline experiences={experiences} />
    </PageContainer>
  );
}
