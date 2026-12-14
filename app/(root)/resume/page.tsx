"use client";

import { redirect } from "next/navigation";
import { useEffect } from "react";

import { useLanguage } from "@/providers/language-provider";

export default function ResumePage() {
  const { t } = useLanguage();

  useEffect(() => {
    redirect(process.env.NEXT_PUBLIC_RESUME_LINK || "/");
  }, []);

  return <div>{t.common.redirectingResume}</div>;
}
