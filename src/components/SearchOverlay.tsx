"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./Icon";
import { useStore } from "@/lib/store";
import { popularSearches, searchProducts } from "@/lib/data";
import { aed } from "@/lib/format";

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) setTimeout(() => ref.current?.focus(), 30);
    const k = (e: KeyboardEvent) => e.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => (q.trim() ? searchProducts(q) : searchProducts("")), [q]);
  if (!searchOpen) return null;
  const close = () => setSearchOpen(false);
  const href = `/?q=${encodeURIComponent(q.trim())}#shop`;

  return (
    <div className="search">
      <div className="search__panel">
        <div className="container search__bar">
          <div className="search__field">
            <Icon name="search" size={20} />
            <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search outfits, labels, fabrics…" aria-label="Search" />
          </div>
          <button type="button" onClick={close} aria-label="Close search"><Icon name="close" size={22} /></button>
        </div>
        <p className="search__perks"><span>4–5 Day UAE Delivery</span><i>·</i><span>100% Real Brands with Tag</span></p>
        <div className="search__body container">
          <div>
            <h4>Popular Searches &amp; Shop by Label</h4>
            <div className="chips chips--sm">
              {popularSearches.map((s) => (
                <button type="button" key={s} className={q.toLowerCase() === s.toLowerCase() ? "is-active" : undefined} onClick={() => setQ(s)}>{s}</button>
              ))}
            </div>
            <Link href="/brands" className="search__more" onClick={close}>Browse All Designer Brands <Icon name="arrow" size={14} /></Link>
          </div>
          <div>
            <h4>Matching Outfits ({results.length})</h4>
            {results.length === 0 ? (
              <p className="muted">No outfits match “{q}”. Try a label or fabric name.</p>
            ) : (
              <ul className="search__results">
                {results.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/product/${p.slug}`} onClick={close}>
                      <span className="search__thumb"><Image src={p.image} alt="" fill sizes="56px" /></span>
                      <span className="search__meta"><strong>{p.name}</strong><small>{p.label} · Original Tag · {aed(p.price)}</small></span>
                      <span className="search__view">View <Icon name="arrow" size={14} /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Link href={href} className="search__all" onClick={close}>View All Matching Outfits <Icon name="arrow" size={14} /></Link>
          </div>
        </div>
      </div>
      <div className="search__scrim" onClick={close} />
    </div>
  );
}
