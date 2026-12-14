import { NextResponse } from "next/server";
import { getStoredOrders, saveStoredOrders } from "@/lib/dataStorage";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const orders = getStoredOrders();
  const order = orders.find((o) => o.id.toUpperCase() === id.toUpperCase());
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }
  return NextResponse.json(order);
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.id.toUpperCase() === id.toUpperCase());

    if (index === -1) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const updated = {
      ...orders[index],
      ...body,
    };

    orders[index] = updated;
    saveStoredOrders(orders);
    return NextResponse.json({ success: true, order: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to update order" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const orders = getStoredOrders();
    const filtered = orders.filter((o) => o.id.toUpperCase() !== id.toUpperCase());

    if (filtered.length === orders.length) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    saveStoredOrders(filtered);
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to delete order" }, { status: 500 });
  }
}
