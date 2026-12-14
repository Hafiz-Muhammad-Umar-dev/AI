import { Suspense } from "react";
import { Hero } from "@/components/Hero";
import { BrandChips, CategoryCards, CollectionTiles, TrustStrip } from "@/components/HomeSections";
import { ShopSection } from "@/components/ShopSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <BrandChips />
      <CategoryCards />
      <CollectionTiles />
      <Suspense fallback={null}>
        <ShopSection />
      </Suspense>
    </>
  );
}
