"use client";

import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import ProjectDescription from "@/components/projects/project-description";
import { buttonVariants } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import CustomTooltip from "@/components/ui/custom-tooltip";
import { ProjectInterface } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { cn, formatDateFromObj } from "@/lib/utils";
import { useLanguage } from "@/providers/language-provider";
import profileImg from "@/public/profile-img.jpg";

interface ProjectDetailContentProps {
  project: ProjectInterface;
}

export function ProjectDetailContent({ project }: ProjectDetailContentProps) {
  const { language, t } = useLanguage();
  const localized = t.projects.items[project.id];

  const title = localized?.title ?? project.companyName;
  const paragraphs =
    localized?.descriptionDetails.paragraphs ??
    project.descriptionDetails.paragraphs;
  const bullets =
    localized?.descriptionDetails.bullets ?? project.descriptionDetails.bullets;

  return (
    <article className="container relative max-w-3xl py-6 lg:py-10">
      <Link
        href="/projects"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "absolute start-[-200px] top-14 hidden xl:inline-flex"
        )}
      >
        <Icons.chevronLeft className="me-2 h-4 w-4 rtl:rotate-180" />
        {t.projects.allProjects}
      </Link>
      <div>
        <time
          dateTime={new Date(project.startDate).toISOString()}
          className="block text-sm text-muted-foreground"
        >
          {formatDateFromObj(project.startDate, language)}
        </time>
        <h1 className="flex items-center justify-between gap-4 mt-2 font-heading text-4xl leading-tight lg:text-5xl">
          <span dir="auto">{title}</span>
          <div className="flex items-center shrink-0">
            {project.githubLink && (
              <CustomTooltip text={t.projects.sourceCodeTooltip}>
                <Link
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.projects.sourceCodeTooltip}
                >
                  <Icons.gitHub className="w-6 ms-4 text-muted-foreground hover:text-foreground" />
                </Link>
              </CustomTooltip>
            )}
            {project.websiteLink && (
              <CustomTooltip text={t.projects.websiteLinkTooltip}>
                <Link
                  href={project.websiteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.projects.websiteLinkTooltip}
                >
                  <Icons.externalLink className="w-6 ms-4 text-muted-foreground hover:text-foreground" />
                </Link>
              </CustomTooltip>
            )}
          </div>
        </h1>
        <ChipContainer textArr={project.category} />
        <div className="mt-4 flex gap-4">
          <Link
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm"
          >
            <Image
              src={profileImg}
              alt={t.site.authorName}
              width={42}
              height={42}
              className="rounded-full bg-background"
            />

            <div className="flex-1 text-start leading-tight">
              <p className="font-medium">{t.site.authorName}</p>
              <p
                dir="ltr"
                className="inline-block font-sans text-[12px] text-muted-foreground"
              >
                @{siteConfig.username}
              </p>
            </div>
          </Link>
        </div>
      </div>

      <Image
        src={project.companyLogoImg}
        alt={title}
        width={720}
        height={405}
        className="shadow-xl my-8 rounded-xl border bg-muted transition-colors"
        priority
      />

      <div className="mb-7">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
          {t.projects.techStack}
        </h2>
        <ChipContainer textArr={project.techStack} />
      </div>

      <div className="mb-7">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
          {t.projects.description}
        </h2>
        <ProjectDescription paragraphs={paragraphs} bullets={bullets} />
      </div>

      <div className="mb-7">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-5">
          {t.projects.pageInfo}
        </h2>
        {project.pagesInfoArr.map((page, ind) => {
          const localizedPage = localized?.pagesInfoArr[ind];
          const pageTitle = localizedPage?.title ?? page.title;
          const pageDescription = localizedPage?.description ?? page.description;

          return (
            <div key={ind} className="mb-6">
              <h3 className="flex items-center font-heading text-xl leading-tight lg:text-xl mt-3 mb-2">
                <Icons.star className="h-5 w-5 me-2 shrink-0" />{" "}
                <span dir="auto">{pageTitle}</span>
              </h3>
              <div>
                {pageDescription && (
                  <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
                    {pageDescription}
                  </p>
                )}
                {page.imgArr.map((img, imgIdx) => (
                  <Image
                    src={img}
                    key={imgIdx}
                    alt={pageTitle}
                    width={720}
                    height={405}
                    className="my-4 rounded-md border bg-muted transition-colors"
                    priority
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <hr className="mt-12" />
      <div className="flex justify-center py-6 lg:py-10">
        <Link
          href="/projects"
          className={cn(buttonVariants({ variant: "ghost" }))}
        >
          <Icons.chevronLeft className="me-2 h-4 w-4 rtl:rotate-180" />
          {t.projects.allProjects}
        </Link>
      </div>
    </article>
  );
}
