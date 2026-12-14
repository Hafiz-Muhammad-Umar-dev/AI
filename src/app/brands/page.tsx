"use client";

import { useState } from "react";
import Link from "next/link";
import { brands } from "@/lib/data";
import { Icon } from "@/components/Icon";

export default function BrandsDirectoryPage() {
  const [search, setSearch] = useState("");

  const filteredBrands = brands.filter((b) =>
    b.toLowerCase().includes(search.toLowerCase())
  );

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const grouped: { [letter: string]: string[] } = {};

  alphabet.forEach((letter) => {
    grouped[letter] = filteredBrands.filter((b) =>
      b.toUpperCase().startsWith(letter)
    );
  });

  return (
    <div className="page container">
      <div className="crumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Designer Brands</span>
      </div>

      <div style={{ textAlign: "center", marginBottom: 36, marginTop: 12 }}>
        <h1 className="page__title">Pakistani Designer Brands Directory</h1>
        <p className="page__lede">
          Explore 100% original designer wear from all 30 of Pakistan’s most prestigious fashion houses, high-street labels, and luxury couturiers, delivered across the UAE.
        </p>
      </div>

      <div style={{ maxWidth: 500, margin: "0 auto 40px" }}>
        <div className="search__field" style={{ background: "var(--paper)" }}>
          <Icon name="search" size={20} style={{ color: "var(--burgundy)" }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search brand name (e.g. Khaadi, Maria B., Sana Safinaz)..."
          />
        </div>
      </div>

      {filteredBrands.length === 0 ? (
        <p className="empty">No brands found matching &quot;{search}&quot;.</p>
      ) : (
        <div style={{ display: "grid", gap: 32 }}>
          {alphabet.map((letter) => {
            const list = grouped[letter];
            if (!list || list.length === 0) return null;
            return (
              <div key={letter} className="panel" style={{ padding: "24px 28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18, borderBottom: "1px solid var(--line)", paddingBottom: 10 }}>
                  <span style={{ fontSize: 22, fontFamily: "var(--serif)", fontWeight: 700, color: "var(--burgundy)", width: 36, height: 36, background: "var(--champagne)", display: "grid", placeItems: "center", borderRadius: "50%" }}>
                    {letter}
                  </span>
                  <span className="muted" style={{ fontSize: 13 }}>{list.length} brand{list.length > 1 ? "s" : ""}</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
                  {list.map((brand) => (
                    <Link
                      key={brand}
                      href={`/?q=${encodeURIComponent(brand)}`}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "12px 16px",
                        background: "var(--champagne-light)",
                        border: "1px solid var(--line)",
                        borderRadius: 6,
                        fontFamily: "var(--serif)",
                        fontSize: 16,
                        color: "var(--burgundy)",
                        transition: "all .15s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "var(--burgundy)";
                        e.currentTarget.style.color = "var(--champagne)";
                        e.currentTarget.style.borderColor = "var(--burgundy)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "var(--champagne-light)";
                        e.currentTarget.style.color = "var(--burgundy)";
                        e.currentTarget.style.borderColor = "var(--line)";
                      }}
                    >
                      <span>{brand}</span>
                      <Icon name="arrow" size={14} style={{ opacity: 0.7 }} />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
