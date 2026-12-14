import { NextResponse } from "next/server";
import { getStoredProducts, saveStoredProducts } from "@/lib/dataStorage";

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const products = getStoredProducts();
  const product = products.find((p) => p.slug === slug);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  return NextResponse.json(product);
}

export async function PUT(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const body = await req.json();
    const products = getStoredProducts();
    const index = products.findIndex((p) => p.slug === slug);

    if (index === -1) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const updated = {
      ...products[index],
      ...body,
      slug: body.slug || products[index].slug,
      price: body.price !== undefined ? Number(body.price) : products[index].price,
    };

    products[index] = updated;
    saveStoredProducts(products);
    return NextResponse.json({ success: true, product: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const products = getStoredProducts();
    const filtered = products.filter((p) => p.slug !== slug);

    if (filtered.length === products.length) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    saveStoredProducts(filtered);
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to delete product" }, { status: 500 });
  }
}
