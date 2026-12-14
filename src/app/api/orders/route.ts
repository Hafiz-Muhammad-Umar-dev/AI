import { NextResponse } from "next/server";
import { getStoredOrders, saveStoredOrders } from "@/lib/dataStorage";
import type { Order } from "@/lib/orders";

export async function GET() {
  const orders = getStoredOrders();
  return NextResponse.json(orders);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const orders = getStoredOrders();
    const id = body.id || `IMP-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order & { status?: string } = {
      id,
      createdAt: body.createdAt || new Date().toISOString(),
      customer: body.customer || { name: "Guest", phone: "", email: "", emirate: "Dubai", address: "", notes: "" },
      payment: body.payment || "Cash on Delivery",
      items: body.items || [],
      total: Number(body.total) || 0,
      discount: Number(body.discount) || 0,
      status: body.status || "Pending",
    };

    orders.unshift(newOrder as any);
    saveStoredOrders(orders);
    return NextResponse.json({ success: true, order: newOrder });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to create order" }, { status: 500 });
  }
}
