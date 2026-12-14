"use client";

import { redirect } from "next/navigation";
import { useEffect } from "react";

import { useLanguage } from "@/providers/language-provider";

export default function ResumeFaPage() {
  const { t } = useLanguage();

  useEffect(() => {
    redirect(process.env.NEXT_PUBLIC_RESUME_FA_LINK || "/");
  }, []);

  return <div>{t.common.redirectingResume}</div>;
}