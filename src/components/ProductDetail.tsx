"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon, WhatsAppIcon } from "./Icon";
import { useStore } from "@/lib/store";
import { sizes, type Product, type Size } from "@/lib/data";
import { aed } from "@/lib/format";
import { whatsappLink } from "@/lib/config";

export function ProductDetail({ product: p }: { product: Product }) {
  const router = useRouter();
  const { addToCart, wishlist, toggleWishlist, openSizeGuide } = useStore();
  const [img, setImg] = useState(0);
  const [type, setType] = useState<"Stitched" | "Unstitched">("Stitched");
  const [size, setSize] = useState<Size>("M");
  const [qty, setQty] = useState(1);
  const saved = wishlist.includes(p.slug);
  const stitched = type === "Stitched";
  const line = { slug: p.slug, size: (stitched ? size : "Unstitched") as Size | "Unstitched", type, qty };

  const waText = `Hello IMPRESSION, I would like to order ${p.name} — ${stitched ? `Stitched, Size ${size}` : "Unstitched 3-Piece"} × ${qty}.`;

  return (
    <div className="page container container--wide">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span><Link href="/new-arrivals">New Arrivals</Link><span>/</span><span aria-current="page">{p.name}</span>
      </nav>
      <div className="pdp">
        <div className="pdp__gallery">
          <div className="pdp__main">
            <Image src={p.gallery[img]} alt={p.name} fill priority sizes="(max-width: 900px) 90vw, 360px" />
          </div>
          {p.gallery.length > 1 && (
            <div className="pdp__thumbs">
              {p.gallery.map((g, i) => (
                <button key={g} type="button" className={i === img ? "is-on" : undefined} onClick={() => setImg(i)} aria-label={`View image ${i + 1}`}>
                  <Image src={g} alt="" fill sizes="64px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pdp__info">
          <span className="badge badge--inline">{p.badge}</span>
          <h1>{p.name}</h1>
          <p className="pdp__sub">IMPRESSION · {p.subtitle}</p>
          <p className="pdp__price">{aed(p.price)} <small>(VAT Included)</small></p>

          <div className="opt">
            <span className="opt__label">Select Type</span>
            <div className="pills">
              <button type="button" className={stitched ? "is-on" : undefined} onClick={() => setType("Stitched")}>Stitched Ready-to-Wear</button>
              <button type="button" className={!stitched ? "is-on" : undefined} onClick={() => setType("Unstitched")}>Unstitched 3-Piece</button>
            </div>
          </div>

          {stitched ? (
            <div className="opt">
              <div className="opt__head"><span className="opt__label">Select Size</span><button type="button" className="underline-btn" onClick={() => openSizeGuide(size, setSize)}>Size Guide</button></div>
              <div className="pills pills--sq">
                {sizes.map((s) => <button key={s} type="button" className={s === size ? "is-on" : undefined} onClick={() => setSize(s)}>{s}</button>)}
              </div>
            </div>
          ) : (
            <p className="muted opt">Unstitched suits include 2.5m shirt, 2.5m trouser &amp; 2.5m dupatta fabric.</p>
          )}

          <div className="opt">
            <span className="opt__label">Quantity</span>
            <div className="qty">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity"><Icon name="minus" size={15} /></button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity"><Icon name="plus" size={15} /></button>
            </div>
          </div>

          <div className="pdp__cta">
            <button type="button" className="btn btn--dark btn--block btn--lg" onClick={() => addToCart(line)}>Add to Bag</button>
            <button type="button" className="btn btn--outline btn--block btn--lg" onClick={() => { addToCart(line, false); router.push("/checkout"); }}>Buy Now</button>
            <a className="btn btn--wa-outline btn--block btn--lg" href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={17} /> Order this Size on WhatsApp</a>
            <button type="button" className="link-btn" onClick={() => toggleWishlist(p.slug)}>
              <Icon name="heart" size={15} fill={saved ? "#8b2332" : "none"} stroke={saved ? "#8b2332" : "currentColor"} /> {saved ? "Saved to wishlist" : "Save to wishlist"}
            </button>
          </div>

          <div className="pdp__details">
            <h2>Product Details</h2>
            <ul>{p.details.map((d) => <li key={d.k}><span>{d.k}:</span> {d.v}</li>)}</ul>
          </div>
        </div>
      </div>
    </div>
  );
}
