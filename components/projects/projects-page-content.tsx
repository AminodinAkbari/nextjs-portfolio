"use client";

import PageContainer from "@/components/common/page-container";
import ProjectCard from "@/components/projects/project-card";
import { ResponsiveTabs } from "@/components/ui/responsive-tabs";
import { Projects } from "@/config/projects";
import { useLanguage } from "@/providers/language-provider";

function renderProjectsGrid(tabVal: string) {
  let projectArr = Projects;
  if (tabVal === "personal") {
    projectArr = projectArr.filter((val) => val.type === "Personal");
  } else if (tabVal === "professional") {
    projectArr = projectArr.filter((val) => val.type === "Professional");
  }

  return (
    <div className="mx-auto my-4 grid justify-center gap-4 sm:grid-cols-2 lg:grid-cols-3 static items-stretch">
      {projectArr.map((project) => (
        <ProjectCard project={project} key={project.id} />
      ))}
    </div>
  );
}

export function ProjectsPageContent() {
  const { t } = useLanguage();

  const tabItems = [
    {
      value: "all",
      label: t.projects.tabs.all,
      content: renderProjectsGrid("all"),
    },
    {
      value: "personal",
      label: t.projects.tabs.personal,
      content: renderProjectsGrid("personal"),
    },
    {
      value: "professional",
      label: t.projects.tabs.professional,
      content: renderProjectsGrid("professional"),
    },
  ];

  return (
    <PageContainer pageKey="projects">
      <ResponsiveTabs items={tabItems} defaultValue="all" />
    </PageContainer>
  );
}
