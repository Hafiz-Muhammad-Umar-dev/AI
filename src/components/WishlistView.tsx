"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon, WhatsAppIcon } from "./Icon";
import { useStore } from "@/lib/store";
import { getProduct, sizes, type Size } from "@/lib/data";
import { aed } from "@/lib/format";
import { whatsappLink } from "@/lib/config";

export function WishlistView() {
  const { wishlist, removeFromWishlist, toggleWishlist, addToCart, ready } = useStore();
  const [picked, setPicked] = useState<Record<string, Size>>({});
  const items = wishlist.map(getProduct).filter((p): p is NonNullable<typeof p> => !!p);

  const share =
    "My IMPRESSION wishlist:\n" + items.map((p) => `• ${p.name} — ${aed(p.price)}`).join("\n");

  return (
    <div className="page container container--mid">
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>My Wishlist</span></nav>
      <div className="wish-head">
        <div>
          <h1 className="page__title page__title--left">My Saved Wishlist ({items.length})</h1>
          <p className="muted">Save your favourite Pakistani outfits and move them to your bag or share on WhatsApp anytime</p>
        </div>
        {items.length > 0 && (
          <a className="btn btn--outline" href={whatsappLink(share)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16} /> Share Wishlist on WhatsApp</a>
        )}
      </div>

      {ready && items.length === 0 ? (
        <div className="empty-box">
          <p>Your wishlist is empty. Tap the heart on any outfit to save it here.</p>
          <Link href="/#shop" className="btn btn--dark">Browse the Edit</Link>
        </div>
      ) : (
        <div className="grid-3">
          {items.map((p) => (
            <article className="pcard pcard--wish" key={p.slug}>
              <Link href={`/product/${p.slug}`} className="pcard__media"><Image src={p.image} alt={p.name} fill sizes="(max-width: 700px) 90vw, 300px" /><span className="badge">{p.badge}</span></Link>
              <button type="button" className="pcard__heart is-on" onClick={() => toggleWishlist(p.slug)} aria-label={`Remove ${p.name}`}><Icon name="heart" size={17} fill="#8b2332" stroke="#8b2332" /></button>
              <div className="pcard__body">
                <h3><Link href={`/product/${p.slug}`}>{p.name}</Link></h3>
                <p className="pcard__sub">IMPRESSION · {p.subtitle.split(" & ")[0]}</p>
                <p className="pcard__price">{aed(p.price)}</p>
                <label className="select">
                  <select value={picked[p.slug] ?? "M"} onChange={(e) => setPicked({ ...picked, [p.slug]: e.target.value as Size })} aria-label="Size">
                    {sizes.map((s) => <option key={s} value={s}>Size: {s}</option>)}
                  </select>
                  <Icon name="chevron" size={16} />
                </label>
                <button type="button" className="btn btn--dark btn--block" onClick={() => { addToCart({ slug: p.slug, size: picked[p.slug] ?? "M", type: "Stitched" }); removeFromWishlist(p.slug); }}>Move to Bag</button>
                <button type="button" className="link-btn link-btn--muted" onClick={() => removeFromWishlist(p.slug)}>Remove</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
