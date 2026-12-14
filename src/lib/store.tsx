"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "./config";
import { getProduct, type Size } from "./data";

export interface CartLine {
  slug: string;
  size: Size | "Unstitched";
  type: "Stitched" | "Unstitched";
  qty: number;
}

interface StoreState {
  ready: boolean;
  cart: CartLine[];
  wishlist: string[];
  cartOpen: boolean;
  searchOpen: boolean;
  sizeGuide: { open: boolean; selected: Size; onSelect?: (s: Size) => void };
  cartCount: number;
  subtotal: number;
  delivery: number;
  total: number;
  addToCart: (line: Omit<CartLine, "qty"> & { qty?: number }, open?: boolean) => void;
  updateQty: (slug: string, size: string, type: string, qty: number) => void;
  removeFromCart: (slug: string, size: string, type: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  removeFromWishlist: (slug: string) => void;
  setCartOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  openSizeGuide: (selected?: Size, onSelect?: (s: Size) => void) => void;
  closeSizeGuide: () => void;
}

const Ctx = createContext<StoreState | null>(null);
const KEY = "impression-store-v1";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sizeGuide, setSizeGuide] = useState<StoreState["sizeGuide"]>({ open: false, selected: "M" });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (Array.isArray(d.cart)) setCart(d.cart);
        if (Array.isArray(d.wishlist)) setWishlist(d.wishlist);
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ cart, wishlist }));
    } catch {}
  }, [cart, wishlist, ready]);

  useEffect(() => {
    document.body.style.overflow = cartOpen || sizeGuide.open ? "hidden" : "";
  }, [cartOpen, sizeGuide.open]);

  const same = (l: CartLine, slug: string, size: string, type: string) => l.slug === slug && l.size === size && l.type === type;

  const addToCart = useCallback<StoreState["addToCart"]>((line, open = true) => {
    setCart((c) => {
      const qty = line.qty ?? 1;
      const i = c.findIndex((l) => same(l, line.slug, line.size, line.type));
      if (i >= 0) return c.map((l, j) => (j === i ? { ...l, qty: l.qty + qty } : l));
      return [...c, { slug: line.slug, size: line.size, type: line.type, qty }];
    });
    if (open) setCartOpen(true);
  }, []);

  const updateQty = useCallback<StoreState["updateQty"]>((slug, size, type, qty) => {
    setCart((c) => c.map((l) => (same(l, slug, size, type) ? { ...l, qty: Math.max(1, Math.min(10, qty)) } : l)));
  }, []);
  const removeFromCart = useCallback<StoreState["removeFromCart"]>((slug, size, type) => {
    setCart((c) => c.filter((l) => !same(l, slug, size, type)));
  }, []);
  const clearCart = useCallback(() => setCart([]), []);
  const toggleWishlist = useCallback((slug: string) => {
    setWishlist((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug]));
  }, []);
  const removeFromWishlist = useCallback((slug: string) => setWishlist((w) => w.filter((s) => s !== slug)), []);

  const openSizeGuide = useCallback((selected: Size = "M", onSelect?: (s: Size) => void) => {
    setSizeGuide({ open: true, selected, onSelect });
  }, []);
  const closeSizeGuide = useCallback(() => setSizeGuide((s) => ({ ...s, open: false })), []);

  const value = useMemo<StoreState>(() => {
    const cartCount = cart.reduce((n, l) => n + l.qty, 0);
    const subtotal = cart.reduce((n, l) => n + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
    const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    return {
      ready, cart, wishlist, cartOpen, searchOpen, sizeGuide, cartCount, subtotal, delivery, total: subtotal + delivery,
      addToCart, updateQty, removeFromCart, clearCart, toggleWishlist, removeFromWishlist,
      setCartOpen, setSearchOpen, openSizeGuide, closeSizeGuide,
    };
  }, [ready, cart, wishlist, cartOpen, searchOpen, sizeGuide, addToCart, updateQty, removeFromCart, clearCart, toggleWishlist, removeFromWishlist, openSizeGuide, closeSizeGuide]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
}
