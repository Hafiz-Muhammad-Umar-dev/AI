"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState, useEffect } from "react";
import { ProductCard } from "./ProductCard";
import { categories, products as staticProducts, searchProducts, seasons, sortOptions, type Product } from "@/lib/data";

export function ShopSection({ onlyNew = false, title = "Shop the IMPRESSION Edit", subtitle = "Search, filter and discover your next favourite look" }: { onlyNew?: boolean; title?: string; subtitle?: string }) {
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [category, setCategory] = useState(sp.get("category") ?? "all");
  const [season, setSeason] = useState(sp.get("season") ?? "all");
  const [sort, setSort] = useState("newest");
  const [items, setItems] = useState<Product[]>(staticProducts);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      })
      .catch(() => {});
  }, []);

  const list = useMemo(() => {
    let out = q.trim() ? searchProducts(q) : [...items];
    if (onlyNew) out = out.filter((p) => p.badge === "New Arrival");
    if (category !== "all") out = out.filter((p) => p.category === category);
    if (season !== "all") out = out.filter((p) => p.seasons.includes(season));
    const s = [...out];
    if (sort === "price-asc") s.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") s.sort((a, b) => b.price - a.price);
    else if (sort === "best") s.sort((a, b) => b.sales - a.sales);
    else s.sort((a, b) => b.order - a.order);
    return s;
  }, [q, category, season, sort, onlyNew, items]);

  return (
    <section className="section shop" id="shop">
      <div className="container">
        <h2 className="section__title">{title}</h2>
        <p className="section__sub">{subtitle}</p>
        <div className="notice">Explore our curated collection of luxury Pakistani pret and unstitched wear. Delivered across the UAE.</div>
        <div className="filters">
          <input type="search" placeholder="Search product, brand, fabric..." value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
            <option value="all">All Categories</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select value={season} onChange={(e) => setSeason(e.target.value)} aria-label="Season">
            <option value="all">All Seasons</option>
            {seasons.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
            {sortOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        {list.length === 0 ? (
          <p className="empty">No outfits match your filters. <button type="button" className="link-btn" onClick={() => { setQ(""); setCategory("all"); setSeason("all"); }}>Clear filters</button></p>
        ) : (
          <div className="grid-4">
            {list.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
