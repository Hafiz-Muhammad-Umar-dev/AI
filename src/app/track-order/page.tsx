import type { Metadata } from "next";
import { Suspense } from "react";
import { TrackOrderView } from "@/components/TrackOrderView";

export const metadata: Metadata = { title: "Track Your Order" };

export default function TrackOrderPage() {
  return (
    <Suspense fallback={null}>
      <TrackOrderView />
    </Suspense>
  );
}
