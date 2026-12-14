import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = { title: "Our Story & UAE Service Promise" };

const promises = [
  { icon: "award", title: "100% Real Brands with Tag", text: "Every outfit is 100% original Pakistani designer wear delivered with its authentic brand tag." },
  { icon: "truck", title: "4–5 Day UAE Delivery", text: "Delivery within 4 to 5 days across Dubai, Abu Dhabi, Sharjah, Ajman, and all Emirates." },
  { icon: "swap", title: "Cash on Delivery Available", text: "Pay conveniently at your doorstep across all Emirates. Please note: no returns or exchanges." },
] as const;

export default function OurStory() {
  return (
    <div className="page container container--wide">
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Our Story</span></nav>
      <h1 className="page__title">Our Story &amp; UAE Service Promise</h1>
      <p className="page__lede">
        Curating authentic Pakistani luxury pret, unstitched suits, and festive wear for women across the United Arab Emirates.<br />
        We blend heritage craftsmanship with contemporary elegance, delivered right to your doorstep.
      </p>
      <div className="promise-grid">
        {promises.map((p) => (
          <div key={p.title} className="promise">
            <Icon name={p.icon} size={30} strokeWidth={1.2} />
            <div><h2>{p.title}</h2><p>{p.text}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
