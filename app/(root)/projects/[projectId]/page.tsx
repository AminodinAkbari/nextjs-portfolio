import { Metadata } from "next";
import { redirect } from "next/navigation";

import { ProjectDetailContent } from "@/components/projects/project-detail-content";
import { Projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { getServerLanguage } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/translations";

interface ProjectPageProps {
  params: Promise<{
    projectId: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { projectId } = await params;
  const project = Projects.find((val) => val.id === projectId);
  const language = await getServerLanguage();
  const t = getDictionary(language);

  if (!project) {
    return {
      title: t.pages.projects.metadata.title,
    };
  }

  const localized = t.projects.items[project.id];

  return {
    title: localized?.title ?? project.companyName,
    description: localized?.shortDescription ?? project.shortDescription,
    alternates: {
      canonical: `${siteConfig.url}/projects/${projectId}`,
    },
  };
}

export default async function Project({ params }: ProjectPageProps) {
  const { projectId } = await params;
  const project = Projects.find((val) => val.id === projectId);
  if (!project) {
    redirect("/projects");
  }

  return <ProjectDetailContent project={project} />;
}
