import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopSection } from "@/components/ShopSection";

export const metadata: Metadata = { title: "Best Sellers" };

export default function BestSellersPage() {
  return (
    <div className="page-top">
      <Suspense fallback={null}>
        <ShopSection title="Best Sellers" subtitle="Our most loved Pakistani designer outfits across the UAE." />
      </Suspense>
    </div>
  );
}
