import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { whatsappLink } from "@/lib/config";

export const metadata: Metadata = { title: "Contact Us & Store Policy" };

const policy = [
  { icon: "award", title: "100% Real Brands with Tag", text: "Every suit is guaranteed 100% original Pakistani designer wear delivered with its authentic brand tag." },
  { icon: "truck", title: "4–5 Day UAE Delivery", text: "Orders are delivered within 4 to 5 business days across all Emirates via trusted UAE courier." },
  { icon: "cash", title: "Cash on Delivery (COD)", text: "Pay in cash at your doorstep upon delivery across the UAE, or pay securely online." },
  { icon: "swap", title: "No Returns or Exchanges", text: "Please review our Size Guide or message us on WhatsApp for exact garment measurements before placing your order, as all sales are final with no returns or exchanges." },
] as const;

export default function Contact() {
  return (
    <div className="page container container--wide">
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></nav>
      <h1 className="page__title">Contact Us &amp; Store Policy</h1>
      <p className="page__lede">Have a question about sizing, brands, or your UAE order? We are here to assist you.</p>
      <div className="two-col">
        <section className="panel">
          <h2>Get in Touch</h2>
          <p className="panel__sub">Reach out for instant sizing support, order updates, or brand authenticity inquiries.</p>
          <a className="btn btn--wa btn--block btn--lg" href={whatsappLink("Hello IMPRESSION, I have a question.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> Chat on WhatsApp (Fastest Response)</a>
          <ul className="contact-list">
            <li><WhatsAppIcon size={17} /><span><strong>UAE Customer Support:</strong> Daily, 10:00 AM – 10:00 PM GST</span></li>
            <li><Icon name="pin" size={17} /><span><strong>Delivery Coverage:</strong> All 7 Emirates (Ajman, Dubai, Sharjah, Abu Dhabi, RAK, Fujairah, UAQ)</span></li>
            <li><Icon name="insta" size={17} /><span><strong>Socials:</strong> @impression.uae on TikTok &amp; Instagram</span></li>
          </ul>
          <ContactForm />
        </section>
        <section className="panel" id="policy">
          <h2>Store &amp; Delivery Policy</h2>
          <p className="panel__sub">Our commitment to authentic Pakistani designer wear and reliable UAE service.</p>
          <ul className="policy">
            {policy.map((p) => (
              <li key={p.title}>
                <Icon name={p.icon} size={26} strokeWidth={1.3} />
                <div><h3>{p.title}</h3><p>{p.text}</p></div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
