"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

const slides = [
  { eyebrow: "Pakistani Womenswear • UAE", title: "IMPRESSION", tagline: "Elegance in Every Thread.", text: "Discover graceful styles for everyday moments and special occasions.", cta: "Shop the Collection", href: "/#shop" },
  { eyebrow: "Festive & Eid Edit", title: "Embroidered Elegance", tagline: "Crafted for every celebration.", text: "Chiffon, raw silk and organza — finished with intricate zari and thread work.", cta: "Shop New Arrivals", href: "/new-arrivals" },
  { eyebrow: "Delivered Across the UAE", title: "100% Real Brands", tagline: "Every outfit with its original tag.", text: "Cash on delivery available across all Emirates.", cta: "Our Promise", href: "/our-story" },
];

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel" aria-label="Featured">
      <Image src="/images/hero.jpg" alt="" fill priority sizes="100vw" className="hero__img" />
      {slides.map((s, n) => (
        <div key={s.title} className={`hero__slide${n === i ? " is-active" : ""}`} aria-hidden={n !== i}>
          <p className="hero__eyebrow">{s.eyebrow}</p>
          <h1 className="hero__title">{s.title}</h1>
          <p className="hero__tagline">{s.tagline}</p>
          <p className="hero__text">{s.text}</p>
          <Link href={s.href} className="hero__cta" tabIndex={n === i ? 0 : -1}>{s.cta} <Icon name="arrow" size={20} /></Link>
        </div>
      ))}
      <div className="hero__dots" role="tablist" aria-label="Slides">
        {slides.map((s, n) => (
          <button key={s.title} type="button" role="tab" aria-selected={n === i} aria-label={`Slide ${n + 1}`} className={n === i ? "is-on" : undefined} onClick={() => setI(n)} />
        ))}
      </div>
    </section>
  );
}
