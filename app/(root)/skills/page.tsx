import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import SkillsCard from "@/components/skills/skills-card";
import { skillGroups } from "@/config/skills";
import { getServerLanguage } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/translations";

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage();
  const t = getDictionary(language);

  return {
    title: t.pages.skills.metadata.title,
    description: t.pages.skills.metadata.description,
  };
}

export default function SkillsPage() {
  return (
    <PageContainer pageKey="skills">
      <SkillsCard groups={skillGroups} />
    </PageContainer>
  );
}