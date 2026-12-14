import { Metadata } from "next";
import { redirect } from "next/navigation";

import { ExperienceDetailContent } from "@/components/experience/experience-detail-content";
import { experiences } from "@/config/experience";
import { siteConfig } from "@/config/site";
import { getServerLanguage } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/translations";

interface ExperienceDetailPageProps {
  params: Promise<{
    expId: string;
  }>;
}

export async function generateMetadata({
  params,
}: ExperienceDetailPageProps): Promise<Metadata> {
  const { expId } = await params;
  const experience = experiences.find((c) => c.id === expId);
  const language = await getServerLanguage();
  const t = getDictionary(language);

  if (!experience) {
    return {
      title: t.experience.notFoundTitle,
    };
  }

  const localized = t.experience.items[experience.id];
  const position = localized?.position ?? experience.position;

  return {
    title: t.experience.metaTitle(position, experience.company),
    description: t.experience.metaDescription(position, experience.company),
    alternates: {
      canonical: `${siteConfig.url}/experience/${expId}`,
    },
  };
}

export default async function ExperienceDetailPage({
  params,
}: ExperienceDetailPageProps) {
  const { expId } = await params;
  const experience = experiences.find((c) => c.id === expId);

  if (!experience) {
    redirect("/experience");
  }

  return <ExperienceDetailContent experience={experience} />;
}
