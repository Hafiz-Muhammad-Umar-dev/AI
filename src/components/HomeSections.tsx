import Image from "next/image";
import Link from "next/link";
import { brands, categories, collectionImages, collections } from "@/lib/data";

export function TrustStrip() {
  return (
    <div className="trust">
      <span>✦ Premium Fashion</span>
      <span>◇ UAE Delivery Available</span>
      <span>♡ WhatsApp Customer Support</span>
      <span>✦ Elegant Styles</span>
    </div>
  );
}

export function BrandChips({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section section--tight" id="labels">
      <div className="container">
        {heading && (
          <>
            <h2 className="section__title">Pakistani Fashion Labels</h2>
            <p className="section__sub">Browse label names for style inspiration. IMPRESSION is an independent store and is not affiliated with these labels.</p>
          </>
        )}
        <div className="rule" />
        <div className="chips">
          {brands.map((b) => (
            <Link key={b} href={`/?q=${encodeURIComponent(b)}#shop`}>{b}</Link>
          ))}
        </div>
        <div className="rule" />
      </div>
    </section>
  );
}

export function CategoryCards() {
  return (
    <section className="section" id="categories">
      <div className="container">
        <h2 className="section__title">Shop by Category</h2>
        <p className="section__sub">Find your style in just one click</p>
        <div className="cat-grid">
          {categories.map((c) => (
            <Link key={c} href={`/?category=${encodeURIComponent(c)}#shop`}>{c}</Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CollectionTiles() {
  return (
    <section className="section section--tight" id="collections">
      <div className="container">
        <div className="tiles">
          {collections.map((c) => {
            const params = new URLSearchParams();
            if ("season" in c) params.set("season", c.season);
            if ("q" in c) params.set("q", c.q);
            if ("category" in c) params.set("category", c.category);
            return (
              <Link key={c.name} href={`/?${params.toString()}#shop`} className="tile">
                <Image src={collectionImages[c.img]} alt="" fill sizes="(max-width: 700px) 50vw, 270px" />
                <span className="tile__label"><strong>{c.name}</strong><em>Explore</em></span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
