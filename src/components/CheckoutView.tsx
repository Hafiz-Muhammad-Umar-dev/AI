"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Icon, WhatsAppIcon } from "./Icon";
import { useStore } from "@/lib/store";
import { getProduct } from "@/lib/data";
import { aed } from "@/lib/format";
import { PROMO_CODES, whatsappLink } from "@/lib/config";
import { newOrderId, saveOrder } from "@/lib/orders";

const emirates = ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"];

const payments = [
  { id: "cod", label: "Cash on Delivery (COD)", note: "Pay with cash upon receiving your order", tag: "Recommended" },
  { id: "card", label: "Credit / Debit Card", note: "A secure payment link will be sent to you on WhatsApp after you place the order" },
  { id: "wallet", label: "Apple Pay / Tabby", note: "A secure payment link will be sent to you on WhatsApp after you place the order" },
];

export function CheckoutView() {
  const router = useRouter();
  const { cart, subtotal, delivery, clearCart, ready } = useStore();
  const [pay, setPay] = useState("cod");
  const [promo, setPromo] = useState("");
  const [pct, setPct] = useState(0);
  const [promoMsg, setPromoMsg] = useState("");
  const [f, setF] = useState({ name: "", phone: "", email: "", emirate: "Dubai", address: "", notes: "" });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const discount = Math.round((subtotal * pct) / 100);
  const total = subtotal - discount + delivery;
  const itemCount = cart.reduce((n, l) => n + l.qty, 0);

  const applyPromo = () => {
    const code = promo.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setPct(PROMO_CODES[code]);
      setPromoMsg(`Code applied: ${PROMO_CODES[code]}% off`);
    } else {
      setPct(0);
      setPromoMsg(code ? "This code is not valid." : "");
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!cart.length) return;
    const id = newOrderId();
    saveOrder({ id, createdAt: new Date().toISOString(), customer: f, payment: payments.find((p) => p.id === pay)?.label ?? pay, items: cart, total, discount });
    clearCart();
    router.push(`/track-order?id=${id}&placed=1`);
  };

  const waMessage =
    "Hello IMPRESSION, I would like to place this order:\n" +
    cart.map((l) => `• ${getProduct(l.slug)?.name} (${l.type}${l.type === "Stitched" ? `, Size ${l.size}` : ""}) × ${l.qty}`).join("\n") +
    `\nTotal: ${aed(total)}\nName: ${f.name}\nEmirate: ${f.emirate}\nAddress: ${f.address}`;

  if (ready && cart.length === 0) {
    return (
      <div className="page container container--narrow center">
        <h1 className="page__title">Your bag is empty</h1>
        <p className="page__lede">Add a few favourites to your bag to continue to checkout.</p>
        <Link href="/new-arrivals" className="btn btn--dark">Explore New Arrivals</Link>
      </div>
    );
  }

  return (
    <div className="page container container--wide">
      <h1 className="page__title page__title--left">Checkout</h1>
      <nav className="crumbs crumbs--left" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Bag</span><span>/</span><span aria-current="page">Checkout</span></nav>

      <form className="checkout" onSubmit={submit}>
        <div className="checkout__main">
          <section className="panel">
            <h2>1. Customer &amp; Shipping Details <Icon name="edit" size={15} /></h2>
            <div className="form">
              <div className="form__row">
                <label>Full Name<input required value={f.name} onChange={set("name")} placeholder="Aisha Al Mansoori" autoComplete="name" /></label>
                <label>Phone / WhatsApp Number<input required type="tel" value={f.phone} onChange={set("phone")} placeholder="+971 50 123 4567" autoComplete="tel" /></label>
              </div>
              <div className="form__row">
                <label>Email Address<input required type="email" value={f.email} onChange={set("email")} placeholder="name@example.com" autoComplete="email" /></label>
                <label>Emirate / City
                  <select value={f.emirate} onChange={set("emirate")}>{emirates.map((e) => <option key={e}>{e}</option>)}</select>
                </label>
              </div>
              <label>Street Address &amp; Building / Villa<input required value={f.address} onChange={set("address")} placeholder="Al Rawda 3, Street 12, Villa 24" autoComplete="street-address" /></label>
              <label>Delivery Notes (Optional)<textarea rows={3} value={f.notes} onChange={set("notes")} placeholder="Please call before delivery" /></label>
            </div>
          </section>

          <section className="panel">
            <h2>2. Payment Method</h2>
            <div className="pay-list" role="radiogroup" aria-label="Payment method">
              {payments.map((p) => (
                <label key={p.id} className={`pay${pay === p.id ? " is-on" : ""}`}>
                  <input type="radio" name="pay" checked={pay === p.id} onChange={() => setPay(p.id)} />
                  <span>
                    <strong>{p.label}</strong>
                    {p.tag && <em className="tag">{p.tag}</em>}
                    {pay === p.id && <small>{p.note}</small>}
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="panel summary">
          <h2>Order Summary ({itemCount} {itemCount === 1 ? "Item" : "Items"})</h2>
          <ul className="sum-lines">
            {cart.map((l) => {
              const p = getProduct(l.slug);
              if (!p) return null;
              return (
                <li key={`${l.slug}-${l.size}-${l.type}`}>
                  <span className="sum-lines__img"><Image src={p.image} alt={p.name} fill sizes="60px" /></span>
                  <div><strong>{p.name}</strong><small>{l.type === "Stitched" ? `Size: ${l.size} · ` : "Unstitched · "}Qty: {l.qty}</small><b>{aed(p.price * l.qty)}</b></div>
                </li>
              );
            })}
          </ul>
          <div className="promo">
            <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo Code or Gift Card" aria-label="Promo code" />
            <button type="button" className="btn btn--dark" onClick={applyPromo}>Apply</button>
          </div>
          {promoMsg && <p className={`form__note${pct ? " ok" : ""}`}>{promoMsg}</p>}
          <dl className="totals">
            <div><dt>Subtotal</dt><dd>{aed(subtotal)}</dd></div>
            {discount > 0 && <div><dt>Discount</dt><dd>− {aed(discount)}</dd></div>}
            <div><dt>Delivery (UAE)</dt><dd>{delivery === 0 ? "Free" : aed(delivery)}</dd></div>
            <div className="totals__grand"><dt>Total <small>(VAT Included)</small></dt><dd>{aed(total)}</dd></div>
          </dl>
          <button type="submit" className="btn btn--dark btn--block btn--lg">Place Order</button>
          <a className="wa-link" href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={15} /> Order via WhatsApp Instead</a>
        </aside>
      </form>
    </div>
  );
}
