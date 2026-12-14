import { Metadata } from "next";

import { ProjectsPageContent } from "@/components/projects/projects-page-content";
import { getServerLanguage } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/translations";

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage();
  const t = getDictionary(language);

  return {
    title: t.pages.projects.metadata.title,
    description: t.pages.projects.metadata.description,
  };
}

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
