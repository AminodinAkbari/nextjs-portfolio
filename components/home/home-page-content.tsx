"use client";

import Image from "next/image";
import Link from "next/link";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { HeroBackground } from "@/components/common/hero-background";
import { HeroCard } from "@/components/common/hero-card";
import { Icons } from "@/components/common/icons";
import ContributionCard from "@/components/contributions/contribution-card";
import ExperienceCard from "@/components/experience/experience-card";
import ProjectCard from "@/components/projects/project-card";
import SkillsCard from "@/components/skills/skills-card";
import { Button, buttonVariants } from "@/components/ui/button";
import { featuredContributions } from "@/config/contributions";
import { experiences } from "@/config/experience";
import { featuredProjects } from "@/config/projects";
import { skillGroups } from "@/config/skills";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/language-provider";
import profileImg from "@/public/profile-img.jpg";

export function HomePageContent() {
  const { language, t } = useLanguage();

  return (
    <ClientPageWrapper>
      <section className="relative h-screen overflow-hidden pb-8 pt-6 md:pb-12 md:py-20 lg:py-32">
        <HeroBackground />
        <HeroCard>
          <div className="flex w-full flex-col items-center justify-center gap-4 md:w-auto md:flex-row md:gap-12 lg:gap-16">
            <Image
              src={profileImg}
              height={400}
              width={400}
              className="shrink-0 left-1/2 top-0 z-20 h-40 w-40 object-cover sm:h-48 sm:w-48 md:h-auto md:w-[400px] md:object-fill rounded-full border-8 border-primary bg-primary"
              alt={t.home.heroImageAlt}
              priority
            />
            <div className="flex w-full flex-col items-center gap-4 rounded-2xl px-3 text-center md:w-auto md:flex-1">
              <AnimatedText
                as="h1"
                delay={0.2}
                className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl"
              >
                {t.home.heroName}
              </AnimatedText>
              <AnimatedText
                as="h3"
                delay={0.4}
                className="font-heading text-base sm:text-xl md:text-xl lg:text-2xl"
              >
                {t.home.heroRole}
              </AnimatedText>
              <div className="mt-4 max-w-[42rem] text-center">
                <p className="leading-relaxed text-muted-foreground text-sm sm:text-base">
                  {t.home.heroBio}
                </p>
              </div>

              <div className="flex flex-col mt-10 items-center justify-center sm:flex-row gap-3 sm:gap-4">
                <AnimatedText delay={0.6}>
                  <Link
                    href={"/resume"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ size: "lg" }))}
                    aria-label={t.home.englishResumeAria}
                  >
                    <Icons.post className="w-4 h-4 me-2" />{" "}
                    {t.home.englishResume}
                  </Link>
                </AnimatedText>
                <AnimatedText delay={0.7}>
                  <Link
                    href={"/resume-fa"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ size: "lg" }))}
                    aria-label={t.home.persianResumeAria}
                  >
                    <Icons.post className="w-4 h-4 me-2" />{" "}
                    <span
                      dir="rtl"
                      className={language === "en" ? "font-persian" : undefined}
                    >
                      {t.home.persianResume}
                    </span>
                  </Link>
                </AnimatedText>
                <AnimatedText delay={0.8}>
                  <Link
                    href={"/contact"}
                    rel="noreferrer"
                    className={cn(
                      buttonVariants({
                        variant: "outline",
                        size: "lg",
                      })
                    )}
                    aria-label={t.home.contactAria}
                  >
                    <Icons.contact className="w-4 h-4 me-2" />{" "}
                    {t.home.contactCta}
                  </Link>
                </AnimatedText>
              </div>
              <AnimatedText delay={1.2}>
                <Icons.chevronDown className="h-6 w-6 mt-10" />
              </AnimatedText>
            </div>
          </div>
        </HeroCard>
      </section>

      <AnimatedSection
        direction="up"
        className="container space-y-6 bg-muted py-10"
        id="projects"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.2] sm:text-3xl md:text-6xl"
          >
            {t.pages.projects.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-relaxed text-muted-foreground sm:text-lg sm:leading-7"
          >
            {t.pages.projects.description}
          </AnimatedText>
        </div>
        <div className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full items-stretch">
            {featuredProjects.map((exp, index) => (
              <AnimatedSection
                key={exp.id}
                delay={0.1 * (index + 1)}
                direction="up"
                className="h-full w-full min-w-0"
              >
                <ProjectCard project={exp} />
              </AnimatedSection>
            ))}
          </div>
        </div>
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/projects">
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="me-2 h-4 w-4" /> {t.home.viewAll}
            </Button>
          </Link>
        </AnimatedText>
      </AnimatedSection>

      <AnimatedSection
        direction="up"
        className="container space-y-6 py-10 my-14"
        id="experience"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.2] sm:text-3xl md:text-6xl"
          >
            {t.pages.experience.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-relaxed text-muted-foreground sm:text-lg sm:leading-7"
          >
            {t.pages.experience.description}
          </AnimatedText>
        </div>
        <div className="mx-auto grid justify-center gap-4 md:w-full lg:grid-cols-3">
          {experiences.slice(0, 3).map((experience, index) => (
            <AnimatedSection
              key={experience.id}
              delay={0.1 * (index + 1)}
              direction="up"
            >
              <ExperienceCard experience={experience} />
            </AnimatedSection>
          ))}
        </div>
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/experience">
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="me-2 h-4 w-4" /> {t.home.viewAll}
            </Button>
          </Link>
        </AnimatedText>
      </AnimatedSection>

      <AnimatedSection
        direction="up"
        className="container space-y-6 bg-muted py-10 my-14"
        id="contributions"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.2] sm:text-3xl md:text-6xl"
          >
            {t.pages.contributions.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-relaxed text-muted-foreground sm:text-lg sm:leading-7"
          >
            {t.pages.contributions.description}
          </AnimatedText>
        </div>
        <ContributionCard contributions={featuredContributions} />
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/contributions">
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="me-2 h-4 w-4" /> {t.home.viewAll}
            </Button>
          </Link>
        </AnimatedText>
      </AnimatedSection>

      <AnimatedSection
        direction="up"
        className="container space-y-6 bg-muted py-10 my-14"
        id="skills"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.2] sm:text-3xl md:text-6xl"
          >
            {t.pages.skills.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-relaxed text-muted-foreground sm:text-lg sm:leading-7"
          >
            {t.pages.skills.description}
          </AnimatedText>
        </div>
        <SkillsCard groups={skillGroups} />
        <AnimatedText delay={0.4} className="flex justify-center">
          <Link href="/skills">
            <Button variant={"outline"} className="rounded-xl">
              <Icons.chevronDown className="me-2 h-4 w-4" /> {t.home.viewAll}
            </Button>
          </Link>
        </AnimatedText>
      </AnimatedSection>
    </ClientPageWrapper>
  );
}
