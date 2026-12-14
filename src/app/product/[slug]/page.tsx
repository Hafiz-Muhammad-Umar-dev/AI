import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/ProductDetail";
import { getStoredProducts } from "@/lib/dataStorage";
import { getProduct } from "@/lib/data";

export function generateStaticParams() {
  const products = getStoredProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const products = getStoredProducts();
  const p = products.find((item) => item.slug === slug) || getProduct(slug);
  return p ? { title: p.name, description: `${p.name} — ${p.subtitle}. AED ${p.price}, VAT included.`, openGraph: { images: [p.image] } } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const products = getStoredProducts();
  const p = products.find((item) => item.slug === slug) || getProduct(slug);
  if (!p) notFound();
  return <ProductDetail product={p} />;
}
