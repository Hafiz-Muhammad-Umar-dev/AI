"use client";

import { useState, type FormEvent } from "react";
import { whatsappLink } from "@/lib/config";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hello IMPRESSION, my name is ${name}${phone ? ` (${phone})` : ""}.\n\n${msg}`;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <form className="form" onSubmit={submit}>
      <div className="form__row">
        <label>Your Name<input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Aisha Al Mansoori" /></label>
        <label>WhatsApp Number (+971)<input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+971 50 123 4567" /></label>
      </div>
      <label>Message / Size Inquiry<textarea required rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="I need help choosing between Size S and M for the Royal Blue Elegance suit…" /></label>
      <button type="submit" className="btn btn--dark btn--block btn--lg">Send Message</button>
      {sent && <p className="form__note" role="status">Opening WhatsApp with your message… we usually reply within minutes.</p>}
    </form>
  );
}
