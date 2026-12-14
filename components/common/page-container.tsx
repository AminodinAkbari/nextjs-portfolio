"use client";

import React from "react";

import { ValidPages } from "@/config/constants";
import { useLanguage } from "@/providers/language-provider";
import { ClientPageWrapper } from "./client-page-wrapper";
import PageHeader from "./page-header";

interface PageContainerProps {
  title?: string;
  description?: string;
  pageKey?: ValidPages;
  children: React.ReactNode;
}

export default function PageContainer({
  title,
  description,
  pageKey,
  children,
}: PageContainerProps) {
  const { t } = useLanguage();
  const resolvedTitle = pageKey ? t.pages[pageKey].title : title || "";
  const resolvedDescription = pageKey
    ? t.pages[pageKey].description
    : description || "";

  return (
    <ClientPageWrapper>
      <div>
        <PageHeader title={resolvedTitle} description={resolvedDescription} />
        <div className="mx-4 sm:mx-6 lg:mx-8 max-w-full overflow-x-clip">
          {children}
        </div>
      </div>
    </ClientPageWrapper>
  );
}
