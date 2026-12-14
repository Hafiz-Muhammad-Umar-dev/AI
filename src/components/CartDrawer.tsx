"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Icon, WhatsAppIcon } from "./Icon";
import { useStore } from "@/lib/store";
import { getProduct } from "@/lib/data";
import { aed } from "@/lib/format";
import { FREE_DELIVERY_THRESHOLD, whatsappLink } from "@/lib/config";

export function CartDrawer() {
  const { cartOpen, setCartOpen, cart, updateQty, removeFromCart, subtotal, delivery, total, cartCount } = useStore();

  useEffect(() => {
    if (!cartOpen) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [cartOpen, setCartOpen]);

  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const unlocked = subtotal >= FREE_DELIVERY_THRESHOLD;

  const message =
    "Hello IMPRESSION, I would like to order:\n" +
    cart.map((l) => `• ${getProduct(l.slug)?.name} (${l.type}${l.type === "Stitched" ? `, Size ${l.size}` : ""}) × ${l.qty}`).join("\n") +
    `\nTotal: ${aed(total)}`;

  return (
    <div className={`drawer${cartOpen ? " is-open" : ""}`} aria-hidden={!cartOpen}>
      <div className="drawer__scrim" onClick={() => setCartOpen(false)} />
      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Shopping bag">
        <div className="drawer__head">
          <h2>Shopping Bag ({cartCount})</h2>
          <button type="button" onClick={() => setCartOpen(false)} aria-label="Close bag"><Icon name="close" size={20} /></button>
        </div>

        {cart.length === 0 ? (
          <div className="drawer__empty">
            <p>Your bag is empty.</p>
            <Link href="/new-arrivals" className="btn btn--dark" onClick={() => setCartOpen(false)}>Explore New Arrivals</Link>
          </div>
        ) : (
          <>
            <div className="drawer__body">
              {/* <div className={`ship-meter${unlocked ? " is-done" : ""}`}>
                <strong>{unlocked ? "You've unlocked Free UAE Delivery!" : `Add ${aed(FREE_DELIVERY_THRESHOLD - subtotal)} more for Free UAE Delivery`}</strong>
                <div className="ship-meter__bar"><span style={{ width: `${progress}%` }} /></div>
                <small>{aed(Math.min(subtotal, FREE_DELIVERY_THRESHOLD))} / {aed(FREE_DELIVERY_THRESHOLD)}</small>
              </div> */}
              <ul className="cart-lines">
                {cart.map((l) => {
                  const p = getProduct(l.slug);
                  if (!p) return null;
                  return (
                    <li key={`${l.slug}-${l.size}-${l.type}`}>
                      <Link href={`/product/${p.slug}`} className="cart-lines__img" onClick={() => setCartOpen(false)}>
                        <Image src={p.image} alt={p.name} fill sizes="80px" />
                      </Link>
                      <div className="cart-lines__info">
                        <h3>{p.name}</h3>
                        <p>{l.type}{l.type === "Stitched" ? ` · Size ${l.size}` : ""}</p>
                        <strong>{aed(p.price)}</strong>
                        <div className="qty qty--sm">
                          <button type="button" onClick={() => (l.qty === 1 ? removeFromCart(l.slug, l.size, l.type) : updateQty(l.slug, l.size, l.type, l.qty - 1))} aria-label="Decrease quantity"><Icon name="minus" size={14} /></button>
                          <span>{l.qty}</span>
                          <button type="button" onClick={() => updateQty(l.slug, l.size, l.type, l.qty + 1)} aria-label="Increase quantity"><Icon name="plus" size={14} /></button>
                        </div>
                      </div>
                      <button type="button" className="cart-lines__remove" onClick={() => removeFromCart(l.slug, l.size, l.type)} aria-label={`Remove ${p.name}`}><Icon name="trash" size={18} /></button>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="drawer__foot">
              <dl className="totals">
                <div><dt>Subtotal</dt><dd>{aed(subtotal)}</dd></div>
                <div><dt>UAE Delivery</dt><dd>{delivery === 0 ? "Free" : aed(delivery)}</dd></div>
                <div className="totals__grand"><dt>Total <small>(VAT Included)</small></dt><dd>{aed(total)}</dd></div>
              </dl>
              <Link href="/checkout" className="btn btn--dark btn--block" onClick={() => setCartOpen(false)}>Proceed to Checkout</Link>
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn--wa-outline btn--block"><WhatsAppIcon size={17} /> Order Bag on WhatsApp</a>
              <button type="button" className="link-btn" onClick={() => setCartOpen(false)}>Continue Shopping</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
