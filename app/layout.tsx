import "./globals.css";

import type { Metadata } from "next";
import { Inter as FontSans } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";

import { Analytics } from "@/components/common/analytics";
import { IranVpnNotice } from "@/components/common/iran-vpn-notice";
import { ThemeProvider } from "@/components/common/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { siteConfig } from "@/config/site";
import { getServerLanguage } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/translations";
import { getDirection } from "@/lib/i18n/types";
import { cn } from "@/lib/utils";
import { LanguageProvider } from "@/providers/language-provider";
import { ModalProvider } from "@/providers/modal-provider";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

// Font files can be colocated inside of `pages`
const fontHeading = localFont({
  src: "../assets/fonts/CalSans-SemiBold.woff2",
  variable: "--font-heading",
});

const fontPersian = localFont({
  src: "../assets/fonts/Vazirmatn-Variable.woff2",
  variable: "--font-vazirmatn",
  weight: "100 900",
  display: "swap",
});

interface RootLayoutProps {
  children: React.ReactNode;
}

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage();
  const t = getDictionary(language);

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: t.site.name,
      template: `%s | ${t.site.name}`,
    },
    description: t.site.description,
    keywords: siteConfig.keywords,
    authors: [
      {
        name: t.site.authorName,
        url: siteConfig.url,
      },
    ],
    creator: siteConfig.username,
    openGraph: {
      type: "website",
      locale: language === "fa" ? "fa_IR" : "en_US",
      url: siteConfig.url,
      title: t.site.name,
      description: t.site.description,
      siteName: t.site.name,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: t.site.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.site.name,
      description: t.site.description,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: t.site.name,
        },
      ],
      creator: `@${siteConfig.username}`,
    },
    icons: {
      icon: siteConfig.iconIco,
      shortcut: siteConfig.logoIcon,
      apple: siteConfig.logoIcon,
    },
    manifest: `${siteConfig.url}/site.webmanifest`,
    alternates: {
      canonical: siteConfig.url,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    },
  };
}

export default async function RootLayout({ children }: RootLayoutProps) {
  const initialLanguage = await getServerLanguage();
  const dir = getDirection(initialLanguage);

  return (
    <html lang={initialLanguage} dir={dir} suppressHydrationWarning>
      <head />
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable,
          fontHeading.variable,
          fontPersian.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="retro"
          enableSystem
          themes={[
            "light",
            "dark",
            "retro",
            "cyberpunk",
            "paper",
            "aurora",
            "synthwave",
          ]}
        >
          <LanguageProvider initialLanguage={initialLanguage}>
            {children}
            <Analytics />
            <Toaster />
            <ModalProvider />
            <IranVpnNotice />
          </LanguageProvider>
        </ThemeProvider>
        <Script
          src="https://convot.xyz/widget.js"
          data-token="H4GLb4uPiZUzijpGNJZZxNt6CPNK3hDrZA5R449-uHHlzoPljubSkhejd3bNkhjaodRcytloM0BsJzUGvYeJ8Q"
          data-api-url="https://api.convot.xyz"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
