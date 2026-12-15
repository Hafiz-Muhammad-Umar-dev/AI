
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "./Icon";
import { Logo } from "./Logo";
import { SearchOverlay } from "./SearchOverlay";
import { useStore } from "@/lib/store";

const nav = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/shop", label: "Shop All", icon: "store" },
  { href: "/brands", label: "Brands", icon: "badge-check" },
  { href: "/new-arrivals", label: "New Arrivals", icon: "star" },
  { href: "/best-sellers", label: "Best Sellers", icon: "star" },
  { href: "/categories", label: "Categories", icon: "shapes" },
  { href: "/wishlist", label: "Wishlist", icon: "heart" },
];

const accountNav = [
  { href: "/track-order", label: "Track Order", icon: "truck" },
  { href: "/account", label: "My Account", icon: "user" },
];

const helpNav = [
  { href: "/our-story", label: "About Us", icon: "info" },
  { href: "/contact", label: "Contact Us", icon: "phone" },
  { href: "/faqs", label: "Delivery, Returns & FAQs", icon: "info" },
];

export function Header() {
  const pathname = usePathname();

  const {
    wishlist,
    cartCount,
    setCartOpen,
    setSearchOpen,
    searchOpen,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  if (pathname?.startsWith("/admin")) return null;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const renderLinks = (
    items: typeof nav
  ) => (
    <nav className="im-drawer__nav">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={() => setMenuOpen(false)}
          className={`im-drawer__link ${
            isActive(item.href) ? "is-active" : ""
          }`}
        >
          <span className="im-drawer__icon">
            <Icon name={item.icon as IconName} size={19} />
          </span>

          <span className="im-drawer__label">
            {item.label}
          </span>

          {isActive(item.href) && (
            <span className="im-drawer__dot" />
          )}
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      <style jsx global>{`

        /* =================================
           HAMBURGER BUTTON
        ================================= */

        .im-hamburger {
          display: none !important;
          width: 43px !important;
          height: 43px !important;
          min-width: 43px !important;

          padding: 10px !important;

          flex-direction: column !important;
          justify-content: center !important;
          align-items: center !important;
          gap: 5px !important;

          background: #fffefa !important;
          border: 1px solid #e9e2d8 !important;
          border-radius: 7px !important;

          cursor: pointer !important;
          flex-shrink: 0 !important;
          position: relative !important;
          z-index: 10 !important;
        }

        .im-hamburger span {
          display: block !important;
          width: 21px !important;
          height: 2px !important;
          background: #29231f !important;
          border-radius: 5px !important;
          flex-shrink: 0 !important;
        }

        /* =================================
           OVERLAY
        ================================= */

        .im-drawer-overlay {
          position: fixed !important;
          inset: 0 !important;
          z-index: 99998 !important;

          background: rgba(20, 17, 15, .58);
          backdrop-filter: blur(3px);
          -webkit-backdrop-filter: blur(3px);

          opacity: 0;
          visibility: hidden;
          pointer-events: none;

          transition: opacity .35s ease,
                      visibility .35s ease;
        }

        .im-drawer-overlay.is-open {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }

        /* =================================
           LEFT SIDEBAR
        ================================= */

        .im-drawer {
          position: fixed !important;

          top: 0 !important;
          bottom: 0 !important;
          left: 0 !important;
          right: auto !important;

          width: min(86vw, 390px) !important;
          height: 100vh !important;
          height: 100dvh !important;

          z-index: 99999 !important;

          background: #fffefa !important;
          color: #29231f !important;

          display: flex !important;
          flex-direction: column !important;

          overflow: hidden !important;

          /* IMPORTANT: START FROM LEFT OUTSIDE SCREEN */
          transform: translate3d(-105%, 0, 0) !important;

          transition: transform .4s cubic-bezier(.22,1,.36,1) !important;

          box-shadow: 15px 0 50px rgba(0,0,0,.13);
        }

        .im-drawer.is-open {
          transform: translate3d(0, 0, 0) !important;
        }

        /* =================================
           DRAWER HEADER
        ================================= */

        .im-drawer__header {
          min-height: 118px !important;
          padding: 18px 22px !important;

          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;

          background: #fffefa !important;
          border-bottom: 1px solid #eee8df !important;

          flex-shrink: 0 !important;
        }

        .im-drawer__brand {
          display: flex !important;
          flex-direction: column !important;
          gap: 6px !important;
          text-decoration: none !important;
          min-width: 0;
        }

        .im-drawer__brand img {
          max-width: 210px;
          height: auto;
        }

        .im-drawer__tagline {
          font-size: 9px !important;
          letter-spacing: 2.2px !important;
          color: #938779 !important;
          font-weight: 500 !important;
        }

        .im-drawer__close {
          width: 37px !important;
          height: 37px !important;

          display: flex !important;
          align-items: center !important;
          justify-content: center !important;

          border: 1px solid #eee6dc !important;
          border-radius: 50% !important;

          background: #f6f2ec !important;
          color: #473b32 !important;

          cursor: pointer !important;
          flex-shrink: 0 !important;

          transition: all .25s ease;
        }

        .im-drawer__close:hover {
          background: #842d3c !important;
          color: white !important;
        }

        /* =================================
           SCROLL AREA
        ================================= */

        .im-drawer__content {
          flex: 1 !important;
          min-height: 0 !important;

          overflow-y: auto !important;
          overscroll-behavior: contain;

          padding: 23px 17px 25px !important;

          scrollbar-width: thin;
          scrollbar-color: #ddd4c9 transparent;
        }

        .im-drawer__section {
          margin-bottom: 25px !important;
        }

        .im-drawer__heading {
          margin: 0 0 11px 12px !important;

          font-size: 10px !important;
          font-weight: 700 !important;
          letter-spacing: 2px !important;

          color: #a09687 !important;
        }

        /* =================================
           NAV LINKS
        ================================= */

        .im-drawer__nav {
          display: flex !important;
          flex-direction: column !important;
          gap: 3px !important;
        }

        .im-drawer__link {
          width: 100% !important;
          min-height: 53px !important;

          padding: 0 12px !important;

          display: flex !important;
          align-items: center !important;
          gap: 13px !important;

          text-decoration: none !important;

          color: #403a33 !important;

          font-family: inherit !important;
          font-size: 14px !important;
          font-weight: 500 !important;

          border: 1px solid transparent !important;
          border-radius: 8px !important;

          background: transparent !important;

          text-align: left !important;
          cursor: pointer !important;

          transition: all .22s ease;
        }

        .im-drawer__icon {
          width: 35px !important;
          height: 35px !important;

          display: flex !important;
          align-items: center !important;
          justify-content: center !important;

          flex-shrink: 0 !important;

          background: #f4f0e9 !important;
          color: #685a4d !important;

          border-radius: 8px !important;

          transition: all .22s ease;
        }

        .im-drawer__link:hover {
          background: #f7f2ed !important;
          color: #842d3c !important;
        }

        .im-drawer__link:hover .im-drawer__icon {
          background: #eee2de !important;
          color: #842d3c !important;
        }

        /* ACTIVE */

        .im-drawer__link.is-active {
          background: #f6edeb !important;
          border-color: #eededb !important;
          color: #842d3c !important;
          font-weight: 650 !important;
        }

        .im-drawer__link.is-active .im-drawer__icon {
          background: #842d3c !important;
          color: #ffffff !important;
        }

        .im-drawer__label {
          flex: 1 !important;
        }

        .im-drawer__dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #842d3c;
        }

        /* =================================
           SHOPPING BAG
        ================================= */

        .im-drawer__badge {
          min-width: 25px;
          height: 25px;

          padding: 0 7px;
          margin-left: auto;

          display: flex !important;
          align-items: center !important;
          justify-content: center !important;

          background: #842d3c !important;
          color: white !important;

          border-radius: 50px;

          font-size: 11px !important;
          font-weight: 700 !important;
        }

        /* =================================
           FOOTER
        ================================= */

        .im-drawer__footer {
          flex-shrink: 0 !important;

          padding: 16px 20px 22px !important;

          background: #fffefa !important;
          border-top: 1px solid #eee8df !important;

          text-align: center !important;
        }

        .im-drawer__footer-line {
          width: 35px;
          height: 2px;
          background: #842d3c;
          margin: 0 auto 11px;
        }

        .im-drawer__footer-title {
          margin: 0 !important;
          color: #47372f !important;
          font-family: Georgia, serif !important;
          font-size: 16px !important;
          letter-spacing: 3px !important;
        }

        .im-drawer__footer-subtitle {
          display: block;
          margin-top: 5px !important;
          color: #9a9184 !important;
          font-size: 9px !important;
          letter-spacing: 2px !important;
        }

        /* =================================
           RESPONSIVE HEADER
        ================================= */

        @media (max-width: 768px) {

          .im-hamburger {
            display: flex !important;
          }

          .header__left,
          .header__nav {
            display: none !important;
          }

          .header__top {
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
            min-height: 75px !important;
            gap: 8px !important;
          }

          .header__right {
            display: flex !important;
            align-items: center !important;
            justify-content: flex-end !important;
            flex-shrink: 0 !important;
            gap: 6px !important;
          }

          .header__right .header__btn {
            padding: 6px !important;
          }

          .header__right .header__btn span {
            display: none !important;
          }
        }

        @media (max-width: 480px) {

          .im-drawer {
            width: 86vw !important;
          }

          .im-drawer__header {
            min-height: 108px !important;
            padding: 16px 18px !important;
          }

          .im-drawer__content {
            padding: 19px 13px 22px !important;
          }

          .im-drawer__section {
            margin-bottom: 21px !important;
          }

          .im-drawer__link {
            min-height: 49px !important;
            font-size: 13px !important;
          }

          .im-drawer__footer {
            padding: 13px 15px 18px !important;
          }
        }

      `}</style>

      {/* =================================
          MAIN HEADER
      ================================= */}

      <header className={`header${scrolled ? " header--scrolled" : ""}`}>
        <div className="header__top container">

          {/* HAMBURGER */}
          <button
            type="button"
            className="im-hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className="header__left" aria-label="Quick links">
            <Link href="/brands">Brands</Link>
            <Link href="/new-arrivals">New Arrivals</Link>
          </nav>

          <Logo />

          <div className="header__right">

            <button
              type="button"
              className={`header__btn${searchOpen ? " is-active" : ""}`}
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              <Icon name="search" size={16} />
              <span>Search</span>
            </button>

            <Link
              href="/wishlist"
              className="header__btn"
              aria-label={`Wishlist (${wishlist.length})`}
            >
              <Icon
                name="heart"
                size={15}
                fill={wishlist.length ? "#8b2332" : "none"}
                stroke={wishlist.length ? "#8b2332" : "currentColor"}
              />
              <span>{wishlist.length}</span>
            </Link>

            <button
              type="button"
              className="header__btn"
              onClick={() => setCartOpen(true)}
              aria-label={`Bag (${cartCount})`}
            >
              <span>Bag {cartCount}</span>
              <Icon name="bag" size={15} />
            </button>

          </div>
        </div>

        <nav className="header__nav" aria-label="Main">
          {nav.slice(0, 5).map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "is-active" : undefined}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <SearchOverlay />
      </header>

      {/* =================================
          OVERLAY
      ================================= */}

      <div
        className={`im-drawer-overlay ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* =================================
          LEFT SLIDING SIDEBAR
      ================================= */}

      <aside
        className={`im-drawer ${menuOpen ? "is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >

        {/* BRAND HEADER */}

        <div className="im-drawer__header">

          <Link
            href="/"
            className="im-drawer__brand"
            onClick={() => setMenuOpen(false)}
          >
            <Logo hideText />

            <span className="im-drawer__tagline">
              ELEGANCE IN EVERY THREAD
            </span>
          </Link>

          <button
            type="button"
            className="im-drawer__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <Icon name="x" size={19} />
          </button>

        </div>

        {/* SCROLLABLE NAVIGATION */}

        <div className="im-drawer__content">

          <section className="im-drawer__section">
            <p className="im-drawer__heading">DISCOVER</p>
            {renderLinks(nav.slice(0, 6))}
          </section>

          <section className="im-drawer__section">
            <p className="im-drawer__heading">SHOPPING</p>

            <button
              type="button"
              className="im-drawer__link"
              onClick={() => {
                setMenuOpen(false);
                setCartOpen(true);
              }}
            >
              <span className="im-drawer__icon">
                <Icon name="bag" size={19} />
              </span>

              <span className="im-drawer__label">
                Shopping Bag
              </span>

              <span className="im-drawer__badge">
                {cartCount}
              </span>
            </button>

            {renderLinks(nav.slice(6))}
          </section>

          <section className="im-drawer__section">
            <p className="im-drawer__heading">YOUR ACCOUNT</p>
            {renderLinks(accountNav)}
          </section>

          <section className="im-drawer__section">
            <p className="im-drawer__heading">HELP & SUPPORT</p>
            {renderLinks(helpNav)}
          </section>

        </div>

        {/* FOOTER */}

        <div className="im-drawer__footer">
          <div className="im-drawer__footer-line" />

          <p className="im-drawer__footer-title">
            IMPRESSION
          </p>

          <span className="im-drawer__footer-subtitle">
            ELEGANCE IN EVERY THREAD
          </span>
        </div>

      </aside>
    </>
  );
}
