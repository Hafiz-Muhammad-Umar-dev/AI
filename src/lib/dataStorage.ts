import fs from "fs";
import path from "path";
import { products as initialProducts, type Product } from "./data";
import type { Order } from "./orders";

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function getStoredProducts(): Product[] {
  try {
    ensureDataDir();
    if (!fs.existsSync(PRODUCTS_FILE)) {
      fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(initialProducts, null, 2), "utf-8");
      return initialProducts;
    }
    const raw = fs.readFileSync(PRODUCTS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialProducts;
  } catch {
    return initialProducts;
  }
}

export function saveStoredProducts(prods: Product[]) {
  try {
    ensureDataDir();
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(prods, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save products:", err);
  }
}

export function getStoredOrders(): Order[] {
  try {
    ensureDataDir();
    if (!fs.existsSync(ORDERS_FILE)) {
      const defaultOrders: Order[] = [
        {
          id: "IMP-1042",
          createdAt: new Date().toISOString(),
          customer: { name: "Aisha Al Mansoori", phone: "+971501234567", email: "aisha@example.com", emirate: "Dubai", address: "Al Wasl Road, Villa 12", notes: "Please call on arrival" },
          payment: "Cash on Delivery (COD)",
          items: [{ slug: "emerald-grace", size: "M", type: "Stitched", qty: 1 }],
          total: 75,
          discount: 0,
          status: "Pending",
        } as any,
      ];
      fs.writeFileSync(ORDERS_FILE, JSON.stringify(defaultOrders, null, 2), "utf-8");
      return defaultOrders;
    }
    const raw = fs.readFileSync(ORDERS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredOrders(orders: Order[]) {
  try {
    ensureDataDir();
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save orders:", err);
  }
}
