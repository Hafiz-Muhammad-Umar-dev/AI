"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Icon, WhatsAppIcon } from "./Icon";
import { Logo } from "./Logo";
import { useStore } from "@/lib/store";
import { whatsappLink } from "@/lib/config";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const { openSizeGuide } = useStore();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>Your trusted destination for premium Pakistani fashion in the UAE. Experience heritage, quality, and timeless style.</p>
          <div className="footer__social">
            <a href="https://www.instagram.com/impression.fashion1?evlk=MTE0am95eHpidmtkcQ==" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon name="insta" size={17} /></a>
            <a href="tiktok.com/@impression.fashion" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><Icon name="tiktok" size={17} /></a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon size={17} /></a>
          </div>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li><Link href="/new-arrivals">New Arrivals</Link></li>
            <li><Link href="/brands">Pakistani Brands</Link></li>
            <li><Link href="/?category=Unstitched%20Suits#shop">Unstitched Suits</Link></li>
            <li><Link href="/?category=Luxury%20Pret#shop">Luxury Pret</Link></li>
            <li><Link href="/?q=Eid#shop">Festive &amp; Eid Wear</Link></li>
          </ul>
        </div>
        <div>
          <h4>Customer Care</h4>
          <ul>
            <li><Link href="/track-order">Track Your Order</Link></li>
            <li><button type="button" onClick={() => openSizeGuide()}>Size Guide</button></li>
            <li><Link href="/contact#policy">UAE Delivery &amp; COD Info</Link></li>
            <li><Link href="/contact#policy">Store Policy</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4>Join the IMPRESSION Edit</h4>
          <p>Subscribe for exclusive collections, private edits, and UAE launch previews.</p>
          {done ? (
            <p className="footer__thanks"><Icon name="check" size={15} /> Thank you, you&apos;re on the list.</p>
          ) : (
            <form className="footer__form" onSubmit={subscribe}>
              <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email address" required />
              <button type="submit">Subscribe</button>
            </form>
          )}
          <div className="pay-badges" aria-label="Accepted payments">
            <span>COD</span>
            <span className="pay-visa">VISA</span>
            <span className="pay-mc"><i /><i /></span>
            <span> Pay</span>
            <span className="pay-tabby">tabby</span>
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} IMPRESSION UAE. All rights reserved.</span>
        <span className="footer__legal">
          <Link href="/terms">Terms of Service</Link>
          <i aria-hidden="true">·</i>
          <Link href="/privacy">Privacy Policy</Link>
        </span>
      </div>
    </footer>
  );
}
