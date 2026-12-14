import { NextResponse } from "next/server";
import { getStoredProducts, saveStoredProducts } from "@/lib/dataStorage";
import type { Product } from "@/lib/data";

export async function GET() {
  const products = getStoredProducts();
  return NextResponse.json(products);
}

export async function POST(req: Request) {
  try {
    const body: Product = await req.json();
    if (!body.name || !body.price) {
      return NextResponse.json({ error: "Name and price are required" }, { status: 400 });
    }
    const products = getStoredProducts();
    const slug = body.slug || body.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    
    // Check if slug exists
    if (products.some((p) => p.slug === slug)) {
      return NextResponse.json({ error: "Product with this slug already exists" }, { status: 400 });
    }

    const newProduct: Product = {
      slug,
      name: body.name,
      label: body.label || "IMPRESSION",
      line: body.line || "2-Piece Suits",
      subtitle: body.subtitle || body.category || "Luxury Pret",
      category: body.category || "Ready to Wear",
      seasons: body.seasons || ["Summer", "Spring"],
      tags: body.tags || ["lawn", "stitched", "unstitched"],
      price: Number(body.price) || 100,
      badge: body.badge || "New Arrival",
      image: body.image || "/images/p-emerald-grace.jpg",
      gallery: body.gallery?.length ? body.gallery : [body.image || "/images/p-emerald-grace.jpg"],
      details: body.details || [
        { k: "Fabric", v: "Premium quality fabric" },
        { k: "Detail", v: "Traditional craftsmanship" },
      ],
      order: Date.now(),
      sales: Number(body.sales) || 0,
    };

    products.unshift(newProduct);
    saveStoredProducts(products);
    return NextResponse.json({ success: true, product: newProduct });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to create product" }, { status: 500 });
  }
}
