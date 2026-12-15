import type { Metadata } from "next";
import Link from "next/link";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { whatsappLink } from "@/lib/config";

export const metadata: Metadata = { title: "Delivery, Returns & FAQs" };

const faqs = [
  { q: "How long does delivery take in the UAE?", a: "Orders are delivered within 4 to 5 business days across all Emirates (Dubai, Abu Dhabi, Sharjah, Ajman, RAK, Fujairah, UAQ) via trusted courier." },
  { q: "Are all products 100% original Pakistani designer brands?", a: "Yes, every single suit is 100% original, brand-authentic Pakistani designer wear delivered in its original packaging with brand tags." },
  { q: "What is your return or exchange policy?", a: "We do not offer returns or exchanges. Please consult our Size Guide or reach out on WhatsApp before ordering to ensure the perfect fit." },
  { q: "Do you offer Cash on Delivery (COD)?", a: "Yes, Cash on Delivery is available across all UAE locations alongside secure online payment options (Cards, Tabby, etc.)." },
];

export default function FaqsPage() {
  return (
    <div className="page container container--wide">
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>FAQs &amp; Delivery</span></nav>
      <h1 className="page__title">Delivery, Returns &amp; FAQs</h1>
      <p className="page__lede">Everything you need to know about shopping authentic Pakistani fashion with IMPRESSION UAE.</p>
      <div className="two-col">
        <section className="panel">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list" style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "20px" }}>
            {faqs.map((f, i) => (
              <div key={i} style={{ borderBottom: "1px solid var(--border, #eee)", paddingBottom: "16px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "6px" }}>{f.q}</h3>
                <p style={{ color: "var(--muted, #666)", fontSize: "14px", lineHeight: 1.5 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <h2>Need Personal Assistance?</h2>
          <p className="panel__sub">Our team is available daily from 10:00 AM to 10:00 PM GST to help with sizing, order tracking, and styling.</p>
          <a className="btn btn--wa btn--block btn--lg" href={whatsappLink("Hello IMPRESSION, I have a question about delivery/FAQs.")} target="_blank" rel="noopener noreferrer" style={{ marginTop: "20px" }}><WhatsAppIcon size={18} /> Chat on WhatsApp</a>
          <div style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <Link href="/track-order" className="btn btn--outline btn--block">Track Your Order Status</Link>
            <Link href="/contact" className="btn btn--dark btn--block">Contact Us Page</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
