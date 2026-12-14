import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import GithubRedirectCard from "@/components/contact/github-redirect-card";
import { ContactForm } from "@/components/forms/contact-form";
import { getServerLanguage } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/translations";

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage();
  const t = getDictionary(language);

  return {
    title: t.pages.contact.metadata.title,
    description: t.pages.contact.metadata.description,
  };
}

export default function ContactPage() {
  return (
    <PageContainer pageKey="contact">
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="flex-1">
          <ContactForm />
        </div>
        <div className="flex-1 flex justify-end">
          <GithubRedirectCard />
        </div>
      </div>
    </PageContainer>
  );
}
