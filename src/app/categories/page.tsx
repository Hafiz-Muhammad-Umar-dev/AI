import type { Metadata } from "next";
import { CategoryCards, CollectionTiles } from "@/components/HomeSections";

export const metadata: Metadata = { title: "Categories" };

export default function Categories() {
  return (
    <div className="page-top">
      <CategoryCards />
      <CollectionTiles />
    </div>
  );
}
