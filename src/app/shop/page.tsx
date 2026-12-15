import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopSection } from "@/components/ShopSection";

export const metadata: Metadata = { title: "Shop All - Designer Pakistani Wear" };

export default function ShopPage() {
  return (
    <div className="page-top">
      <Suspense fallback={null}>
        <ShopSection title="Shop All" subtitle="Browse our complete collection of luxury Pakistani pret and unstitched suits." />
      </Suspense>
    </div>
  );
}
