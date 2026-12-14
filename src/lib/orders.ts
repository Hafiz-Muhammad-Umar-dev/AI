import type { CartLine } from "./store";

export interface Order {
  id: string;
  createdAt: string;
  customer: { name: string; phone: string; email: string; emirate: string; address: string; notes: string };
  payment: string;
  items: CartLine[];
  total: number;
  discount: number;
}

const KEY = "impression-orders-v1";

export function loadOrders(): Order[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as Order[];
  } catch {
    return [];
  }
}

export function saveOrder(o: Order) {
  try {
    localStorage.setItem(KEY, JSON.stringify([o, ...loadOrders()].slice(0, 20)));
  } catch {}
}

export function newOrderId() {
  return `IMP-${Math.floor(1000 + Math.random() * 9000)}`;
}
