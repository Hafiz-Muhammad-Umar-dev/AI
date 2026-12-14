"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { SearchOverlay } from "./SearchOverlay";
import { useStore } from "@/lib/store";

const nav = [
  { href: "/", label: "Home" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/categories", label: "Categories" },
  { href: "/our-story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  const { wishlist, cartCount, setCartOpen, setSearchOpen, searchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`header${scrolled ? " header--scrolled" : ""}`}>
      <div className="header__top container">
        <nav className="header__left" aria-label="Quick links">
          <Link href="/brands">Brands</Link>
          <Link href="/new-arrivals">New Arrivals</Link>
        </nav>
        <Logo />
        <div className="header__right">
          <button type="button" className={`header__btn${searchOpen ? " is-active" : ""}`} onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
            <Icon name="search" size={16} /> <span>Search</span>
          </button>
          <Link href="/wishlist" className="header__btn" aria-label={`Wishlist (${wishlist.length})`}>
            <Icon name="heart" size={15} fill={wishlist.length ? "#8b2332" : "none"} stroke={wishlist.length ? "#8b2332" : "currentColor"} /> <span>{wishlist.length}</span>
          </Link>
          <button type="button" className="header__btn" onClick={() => setCartOpen(true)} aria-label={`Bag (${cartCount})`}>
            <span>Bag {cartCount}</span> <Icon name="bag" size={15} />
          </button>
        </div>
      </div>
      <nav className="header__nav" aria-label="Main">
        {nav.map((n) => {
          const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined}>
              {n.label}
            </Link>
          );
        })}
      </nav>
      <SearchOverlay />
    </header>
  );
}
