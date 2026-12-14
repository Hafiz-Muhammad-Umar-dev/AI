"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Icon, WhatsAppIcon } from "./Icon";
import { whatsappLink } from "@/lib/config";

export function AccountView() {
  const [tab, setTab] = useState<"in" | "up">("in");
  const [method, setMethod] = useState<"email" | "otp">("email");
  const [show, setShow] = useState(false);
  const [note, setNote] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setNote("Accounts are coming soon — for now you can check out as a guest, or order via WhatsApp.");
  };

  return (
    <div className="page container">
      <div className="auth">
        <div className="auth__tabs" role="tablist">
          <button type="button" role="tab" aria-selected={tab === "in"} className={tab === "in" ? "is-on" : undefined} onClick={() => setTab("in")}>Sign In</button>
          <button type="button" role="tab" aria-selected={tab === "up"} className={tab === "up" ? "is-on" : undefined} onClick={() => setTab("up")}>Create Account</button>
        </div>
        <h1>{tab === "in" ? "Welcome Back" : "Create Your Account"}</h1>
        <p className="muted center">{tab === "in" ? "Sign in to access your saved UAE addresses, wishlist, and order history" : "Save your UAE addresses, wishlist and order history"}</p>

        <div className="seg seg--wide" role="tablist" aria-label="Method">
          <button type="button" className={method === "email" ? "is-on" : undefined} onClick={() => setMethod("email")}>Email &amp; Password</button>
          <button type="button" className={method === "otp" ? "is-on" : undefined} onClick={() => setMethod("otp")}>WhatsApp OTP</button>
        </div>

        <form className="form" onSubmit={submit}>
          {tab === "up" && <label>Full Name<input required placeholder="Aisha Al Mansoori" autoComplete="name" /></label>}
          {method === "email" ? (
            <>
              <label>Email Address<input required type="email" placeholder="name@example.com" autoComplete="email" /></label>
              <label>Password
                <span className="pw">
                  <input required type={show ? "text" : "password"} placeholder="••••••••" autoComplete={tab === "in" ? "current-password" : "new-password"} minLength={8} />
                  <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}><Icon name={show ? "eyeOff" : "eye"} size={18} /></button>
                </span>
              </label>
              {tab === "in" && (
                <div className="auth__row">
                  <label className="check"><input type="checkbox" /> Remember me</label>
                  <Link href="/contact" className="underline-btn">Forgot Password?</Link>
                </div>
              )}
            </>
          ) : (
            <label>WhatsApp Number (+971)<input required type="tel" placeholder="+971 50 123 4567" autoComplete="tel" /></label>
          )}
          <button type="submit" className="btn btn--dark btn--block btn--lg">{tab === "in" ? "Sign In" : "Create Account"}</button>
        </form>
        {note && <p className="form__note" role="status">{note}</p>}

        <div className="or"><span>OR</span></div>
        <a className="btn btn--wa-outline btn--block btn--lg" href={whatsappLink("Hello IMPRESSION, please send me a login code.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={17} /> Continue with WhatsApp OTP</a>
        <p className="auth__guest">Checkout without an account → <Link href="/checkout" className="underline-btn">Continue as Guest</Link></p>
      </div>
    </div>
  );
}
