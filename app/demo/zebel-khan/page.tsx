import React from "react";

import { BalloonSection } from "@/components/demo/zebel-khan/balloon-section";
import { BranchesAndFooter } from "@/components/demo/zebel-khan/branches-and-footer";
import { HeroSection } from "@/components/demo/zebel-khan/hero-section";
import { ProductShowroom } from "@/components/demo/zebel-khan/product-showroom";
import { ProductSpotlights } from "@/components/demo/zebel-khan/product-spotlights";
import { StickyHeader } from "@/components/demo/zebel-khan/sticky-header";

export default function ZebelKhanPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <StickyHeader />
      <HeroSection />
      <ProductSpotlights />
      <ProductShowroom />
      <BalloonSection />
      <BranchesAndFooter />
    </main>
  );
}
