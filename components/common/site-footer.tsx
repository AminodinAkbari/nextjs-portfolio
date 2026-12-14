"use client";

import Link from "next/link";
import * as React from "react";

import { buttonVariants } from "@/components/ui/button";
import CustomTooltip from "@/components/ui/custom-tooltip";
import { SocialLinks } from "@/config/socials";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/language-provider";

export function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
  const { t } = useLanguage();

  return (
    <footer className={cn(className)}>
      <div className="container flex items-center justify-center gap-8 mt-10 py-10 md:h-24">
        {SocialLinks.map((item, ind) => (
          <CustomTooltip
            icon={item.icon}
            text={item.username}
            textDir="ltr"
            key={ind}
          >
            <Link
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.common.socialLinkAria(item.name)}
              className={cn(
                buttonVariants({
                  variant: "ghost",
                  size: "sm",
                }),
                "h-10 w-10 p-2"
              )}
            >
              <item.icon className="h-5 w-5" />
            </Link>
          </CustomTooltip>
        ))}
      </div>
    </footer>
  );
}
