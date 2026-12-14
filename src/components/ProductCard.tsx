"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "./Icon";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/data";
import { aed } from "@/lib/format";

export function ProductCard({ product: p }: { product: Product }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const router = useRouter();
  const saved = wishlist.includes(p.slug);
  const buyNow = () => {
    addToCart({ slug: p.slug, size: "M", type: "Stitched" }, false);
    router.push("/checkout");
  };

  return (
    <article className="pcard">
      <Link href={`/product/${p.slug}`} className="pcard__media">
        <Image src={p.image} alt={p.name} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 280px" />
        <span className="badge">{p.badge}</span>
      </Link>
      <button type="button" className={`pcard__heart${saved ? " is-on" : ""}`} onClick={() => toggleWishlist(p.slug)} aria-pressed={saved} aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}>
        <Icon name="heart" size={17} fill={saved ? "#8b2332" : "none"} stroke={saved ? "#8b2332" : "currentColor"} />
      </button>
      <div className="pcard__body">
        <h3><Link href={`/product/${p.slug}`}>{p.name}</Link></h3>
        <p className="pcard__sub">IMPRESSION · {p.line}</p>
        <p className="pcard__price">{aed(p.price)}</p>
        <div className="pcard__actions">
          <button type="button" className="btn btn--dark" onClick={() => addToCart({ slug: p.slug, size: "M", type: "Stitched" })}>Add to Bag</button>
          <button type="button" className="btn btn--outline" onClick={buyNow}>Buy Now</button>
        </div>
      </div>
    </article>
  );
}
