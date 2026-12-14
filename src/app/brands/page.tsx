import type { Metadata } from "next";
import { BrandChips } from "@/components/HomeSections";

export const metadata: Metadata = { title: "Pakistani Fashion Labels" };

export default function Brands() {
  return (
    <div className="page-top">
      <BrandChips />
    </div>
  );
}
