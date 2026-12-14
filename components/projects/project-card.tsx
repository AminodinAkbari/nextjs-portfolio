"use client";

import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import { ProjectInterface } from "@/config/projects";
import { useLanguage } from "@/providers/language-provider";

interface ProjectCardProps {
  project: ProjectInterface;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLanguage();
  const localized = t.projects.items[project.id];
  const title = localized?.title ?? project.companyName;
  const shortDescription = localized?.shortDescription ?? project.shortDescription;

  return (
    <div className="relative p-6 w-full bg-background border border-border rounded-lg h-full flex flex-col">
      <div className="relative w-full h-[200px] flex-shrink-0">
        <Image
          className="rounded-lg border border-border object-cover"
          src={project.companyLogoImg}
          alt={title}
          fill
        />
      </div>
      <div className="pt-5 space-y-3 flex flex-col flex-grow">
        <h5
          dir="auto"
          className="text-2xl font-bold tracking-tight text-foreground"
        >
          {title}
        </h5>
        <p className="line-clamp-3 font-normal leading-relaxed text-muted-foreground flex-grow">
          {shortDescription}
        </p>
        <div className="flex gap-2 flex-wrap">
          <ChipContainer textArr={project.category} />
        </div>
        <Link href={`/projects/${project.id}`} className="mt-auto">
          <Button variant={"default"} className="mt-2 w-full sm:w-auto">
            {t.projects.readMore}
            <Icons.chevronRight className="w-4 ms-1 rtl:rotate-180" />
          </Button>
        </Link>
      </div>
      <div
        className="absolute bottom-4 end-4 p-3 rounded-full bg-background border border-border hidden md:block"
        aria-label={
          project.type === "Personal"
            ? t.projects.personalTypeAria
            : t.projects.professionalTypeAria
        }
        title={
          project.type === "Personal"
            ? t.projects.personalTypeAria
            : t.projects.professionalTypeAria
        }
      >
        {project.type === "Personal" ? (
          <Icons.userFill className="h-4 w-4" />
        ) : (
          <Icons.work className="h-4 w-4" />
        )}
      </div>
    </div>
  );
}
