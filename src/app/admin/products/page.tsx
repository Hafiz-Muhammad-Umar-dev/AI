"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { aed } from "@/lib/format";
import { categories, type Product } from "@/lib/data";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form state
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [price, setPrice] = useState("100");
  const [category, setCategory] = useState<string>(categories[0]);
  const [brand, setBrand] = useState("Khaadi");
  const [subtitle, setSubtitle] = useState("Embroidered Lawn & Cotton");
  const [image, setImage] = useState("/images/p-emerald-grace.jpg");
  const [badge, setBadge] = useState<"New Arrival" | "Best Seller">("New Arrival");
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      if (Array.isArray(data)) setProducts(data);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openAddModal = () => {
    setEditingProduct(null);
    setName("");
    setSlug("");
    setPrice("100");
    setCategory(categories[0]);
    setBrand("Khaadi");
    setSubtitle("Embroidered Lawn & Cotton");
    setImage("/images/p-emerald-grace.jpg");
    setBadge("New Arrival");
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setSlug(p.slug);
    setPrice(p.price.toString());
    setCategory(p.category);
    setBrand(p.label || "Khaadi");
    setSubtitle(p.subtitle);
    setImage(p.image);
    setBadge(p.badge);
    setError("");
    setModalOpen(true);
  };

  const saveProduct = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const payload = {
      name,
      slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      price: Number(price),
      category,
      label: brand,
      subtitle,
      image,
      gallery: [image],
      badge,
      seasons: ["Summer", "Spring", "Winter"],
      tags: ["lawn", "stitched", "unstitched"],
      details: [
        { k: "Fabric", v: subtitle },
        { k: "Delivery", v: "1–2 Days across UAE" },
      ],
    };

    try {
      const url = editingProduct ? `/api/products/${editingProduct.slug}` : "/api/products";
      const method = editingProduct ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        setModalOpen(false);
        fetchProducts();
      } else {
        setError(data.error || "Failed to save product");
      }
    } catch {
      setError("An error occurred while saving.");
    }
  };

  const deleteProduct = async (productSlug: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`/api/products/${productSlug}`, { method: "DELETE" });
      if (res.ok) {
        setProducts(products.filter((p) => p.slug !== productSlug));
      }
    } catch {}
  };

  return (
    <div>
      <div className="admin-topbar">
        <div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 28 }}>Manage Products</h1>
          <p className="muted">Add, edit, or remove products instantly updating the live storefront.</p>
        </div>
        <button type="button" className="btn btn--dark" onClick={openAddModal}>
          + Add New Product
        </button>
      </div>

      {loading ? (
        <p className="empty">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="empty">No products found.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Brand / Label</th>
                <th>Price</th>
                <th>Badge</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.slug}>
                  <td>
                    <div style={{ position: "relative", width: 44, height: 52, borderRadius: 4, overflow: "hidden", background: "#e5dccb" }}>
                      <Image src={p.image} alt={p.name} fill sizes="44px" style={{ objectFit: "cover" }} />
                    </div>
                  </td>
                  <td>
                    <strong>{p.name}</strong>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>{p.subtitle}</div>
                  </td>
                  <td>{p.category}</td>
                  <td>{p.label}</td>
                  <td><strong>{aed(p.price)}</strong></td>
                  <td><span className="badge badge--inline">{p.badge}</span></td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button type="button" className="btn btn--outline" style={{ height: 30, fontSize: 12, padding: "0 10px" }} onClick={() => openEditModal(p)}>
                        Edit
                      </button>
                      <button type="button" className="btn" style={{ height: 30, fontSize: 12, padding: "0 8px", background: "#8b2332", color: "#fff" }} onClick={() => deleteProduct(p.slug)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="modal__scrim" onClick={() => setModalOpen(false)} />
          <div className="modal__card" style={{ maxWidth: 600 }}>
            <button type="button" className="modal__close" onClick={() => setModalOpen(false)} aria-label="Close modal">
              <Icon name="close" size={20} />
            </button>
            <div style={{ paddingBottom: 16, borderBottom: "1px solid var(--line)", marginBottom: 16 }}>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: 22 }}>
                {editingProduct ? "Edit Product" : "Add New Product"}
              </h2>
            </div>

            <form onSubmit={saveProduct} className="form">
              <div className="form__row">
                <label>
                  Product Name
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Emerald Grace" />
                </label>
                <label>
                  URL Slug (Auto or Custom)
                  <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="emerald-grace" disabled={!!editingProduct} />
                </label>
              </div>

              <div className="form__row">
                <label>
                  Price (AED)
                  <input required type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="75" />
                </label>
                <label>
                  Category
                  <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    {categories.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>
              </div>

              <div className="form__row">
                <label>
                  Brand / Label
                  <input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Khaadi" />
                </label>
                <label>
                  Badge
                  <select value={badge} onChange={(e) => setBadge(e.target.value as any)}>
                    <option value="New Arrival">New Arrival</option>
                    <option value="Best Seller">Best Seller</option>
                  </select>
                </label>
              </div>

              <label>
                Subtitle / Fabric description
                <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Printed Lawn & Cotton" />
              </label>

              <label>
                Image URL (or path in public/images/)
                <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="/images/p-emerald-grace.jpg" />
              </label>

              {error && <p className="form__note" role="alert">{error}</p>}

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 16 }}>
                <button type="button" className="btn btn--outline" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn--dark">{editingProduct ? "Save Changes" : "Create Product"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
