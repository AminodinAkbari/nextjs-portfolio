import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import ContributionCard from "@/components/contributions/contribution-card";
import { contributionsUnsorted } from "@/config/contributions";
import { getServerLanguage } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/translations";

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage();
  const t = getDictionary(language);

  return {
    title: t.pages.contributions.metadata.title,
    description: t.pages.contributions.metadata.description,
  };
}

export default function ContributonsPage() {
  return (
    <PageContainer pageKey="contributions">
      <ContributionCard contributions={contributionsUnsorted} />
    </PageContainer>
  );
}
