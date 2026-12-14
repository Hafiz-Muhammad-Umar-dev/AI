"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Icon, WhatsAppIcon } from "./Icon";
import { getProduct } from "@/lib/data";
import { aed } from "@/lib/format";
import { whatsappLink } from "@/lib/config";
import { loadOrders, type Order } from "@/lib/orders";

const sample: Order = {
  id: "IMP-1042",
  createdAt: "2026-12-14T10:30:00",
  customer: { name: "Sample customer", phone: "", email: "", emirate: "Ajman", address: "Al Rawda 3, Street 12, Villa 24", notes: "" },
  payment: "Cash on Delivery",
  items: [
    { slug: "emerald-grace", size: "M", type: "Stitched", qty: 1 },
    { slug: "royal-blue-elegance", size: "L", type: "Stitched", qty: 1 },
  ],
  total: 200,
  discount: 0,
};

const steps = [
  { t: "Order Confirmed", d: "Dec 14, 10:30 AM" },
  { t: "Packed & Quality Checked", d: "Dec 14, 1:15 PM" },
  { t: "Out for Delivery", d: "UAE Courier · Ajman" },
  { t: "Delivered", d: "Est. Dec 15, 2026" },
];

export function TrackOrderView() {
  const sp = useSearchParams();
  const [id, setId] = useState(sp.get("id") ?? "");
  const [contact, setContact] = useState("");
  const [order, setOrder] = useState<Order>(sample);
  const [isSample, setIsSample] = useState(true);
  const [error, setError] = useState("");
  const placed = sp.get("placed") === "1";

  const lookup = (value: string, strictContact?: string) => {
    const clean = value.trim().replace("#", "").toUpperCase();
    const found = loadOrders().find((o) => o.id === clean);
    if (clean === sample.id) { setOrder(sample); setIsSample(true); setError(""); return; }
    if (!found) { setError("We couldn't find that order on this device. Check the ID, or message us on WhatsApp and we'll update you."); return; }
    if (strictContact && !(found.customer.phone.includes(strictContact) || found.customer.email.toLowerCase() === strictContact.toLowerCase())) {
      setError("The phone number or email doesn't match this order.");
      return;
    }
    setOrder(found); setIsSample(false); setError("");
  };

  useEffect(() => {
    const q = sp.get("id");
    if (q) lookup(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = (e: FormEvent) => { e.preventDefault(); lookup(id, contact.trim() || undefined); };

  const stage = isSample ? 2 : 0;
  const status = isSample ? "In Transit" : "Order Confirmed";
  const placedOn = new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className="page container container--narrow2">
      <h1 className="page__title">Track Your Order</h1>
      <p className="page__lede">Enter your Order ID and Phone/Email or view your live UAE delivery status below</p>
      {placed && !isSample && <div className="notice notice--ok" role="status">Thank you! Your order <strong>#{order.id}</strong> has been placed. We&apos;ll confirm it with you on WhatsApp shortly.</div>}

      <form className="panel track-form" onSubmit={submit}>
        <label>Order ID<input value={id} onChange={(e) => setId(e.target.value)} placeholder="#IMP-1042" required /></label>
        <label>Phone Number or Email<input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="+971 50 123 4567 or email@example.com" /></label>
        <button type="submit" className="btn btn--dark">Track Order</button>
      </form>
      {error && <p className="form__note" role="alert">{error}</p>}

      <section className="panel order">
        <header className="order__head">
          <h2>Order #{order.id} <span className="status">{status}</span></h2>
          <p>Placed on {placedOn} • {order.payment} • {aed(order.total)}{isSample ? " • Sample" : ""}</p>
        </header>
        <ol className="timeline">
          {steps.map((s, i) => (
            <li key={s.t} className={i < stage ? "is-done" : i === stage ? "is-current" : undefined}>
              <span className="timeline__dot">{i < stage ? <Icon name="check" size={18} /> : i === stage ? <Icon name={i === 2 ? "truck" : "check"} size={18} /> : null}</span>
              <strong>{s.t}</strong><small>{i === 0 && !isSample ? new Date(order.createdAt).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : s.d}</small>
            </li>
          ))}
        </ol>
        <div className="order__cols">
          <div><h3>Delivery Address</h3><p>{order.customer.address}<br />{order.customer.emirate}, UAE</p></div>
          <div><h3>Items ({order.items.reduce((n, l) => n + l.qty, 0)})</h3>
            {order.items.map((l) => <p key={`${l.slug}-${l.size}`}>{getProduct(l.slug)?.name}{l.type === "Stitched" ? ` — Size ${l.size}` : " — Unstitched"}{l.qty > 1 ? ` × ${l.qty}` : ""}</p>)}
          </div>
        </div>
        <footer className="order__foot">
          <a className="btn btn--wa" href={whatsappLink(`Hello IMPRESSION, I'd like an update on order #${order.id}.`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={17} /> Get Live Updates on WhatsApp</a>
        </footer>
      </section>
    </div>
  );
}
