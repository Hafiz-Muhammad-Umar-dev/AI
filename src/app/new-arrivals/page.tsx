import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopSection } from "@/components/ShopSection";

export const metadata: Metadata = { title: "New Arrivals" };

export default function NewArrivals() {
  return (
    <div className="page-top">
      <Suspense fallback={null}>
        <ShopSection onlyNew title="New Arrivals" subtitle="The latest additions to the IMPRESSION Edit" />
      </Suspense>
    </div>
  );
}
