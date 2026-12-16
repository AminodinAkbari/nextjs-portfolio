import React from "react";

import { HeroSection } from "@/components/demo/rug-and-carpet/hero-section";
import { ProductShowroom } from "@/components/demo/rug-and-carpet/product-showroom";
import { PromoBanners } from "@/components/demo/rug-and-carpet/promo-banners";
import { ShowroomContact } from "@/components/demo/rug-and-carpet/showroom-contact";
import { SiteFooter } from "@/components/demo/rug-and-carpet/site-footer";
import { StickyHeader } from "@/components/demo/rug-and-carpet/sticky-header";
import { WhyChooseUs } from "@/components/demo/rug-and-carpet/why-choose-us";

export default function RugAndCarpetPage() {
  return (
    <>
      <StickyHeader />
      <main className="flex flex-col">
        <HeroSection />
        <WhyChooseUs />
        <ProductShowroom />
        <PromoBanners />
        <ShowroomContact />
      </main>
      <SiteFooter />
    </>
  );
}
