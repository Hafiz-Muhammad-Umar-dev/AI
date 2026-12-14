"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { aed } from "@/lib/format";
import type { Order } from "@/lib/orders";

const statuses = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const [filterStatus, setFilterStatus] = useState("all");

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      if (Array.isArray(data)) setOrders(data);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setOrders(orders.map((o) => (o.id === id ? { ...o, status: newStatus } : o)));
        if (selectedOrder && selectedOrder.id === id) {
          setSelectedOrder({ ...selectedOrder, status: newStatus });
        }
      }
    } catch {}
  };

  const deleteOrder = async (id: string) => {
    if (!confirm(`Are you sure you want to delete order #${id}?`)) return;
    try {
      const res = await fetch(`/api/orders/${id}`, { method: "DELETE" });
      if (res.ok) {
        setOrders(orders.filter((o) => o.id !== id));
        if (selectedOrder?.id === id) setSelectedOrder(null);
      }
    } catch {}
  };

  const filtered = filterStatus === "all" ? orders : orders.filter((o) => (o.status || "Pending") === filterStatus);

  return (
    <div>
      <div className="admin-topbar">
        <div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 28 }}>Manage Orders</h1>
          <p className="muted">View incoming customer orders, update delivery statuses, and review details.</p>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={{ height: 38, padding: "0 12px", background: "var(--paper)", border: "1px solid var(--line-strong)", borderRadius: 4, fontFamily: "var(--sans)", fontSize: 14 }}
          >
            <option value="all">All Statuses</option>
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <p className="empty">Loading orders...</p>
      ) : filtered.length === 0 ? (
        <p className="empty">No orders found.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Phone / Email</th>
                <th>Emirate</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o: any) => (
                <tr key={o.id}>
                  <td><strong>#{o.id}</strong></td>
                  <td>{o.customer?.name}</td>
                  <td>{o.customer?.phone}</td>
                  <td>{o.customer?.emirate}</td>
                  <td><strong>{aed(o.total)}</strong></td>
                  <td>{o.payment}</td>
                  <td>
                    <select
                      value={o.status || "Pending"}
                      onChange={(e) => updateStatus(o.id, e.target.value)}
                      style={{ padding: "4px 8px", borderRadius: 4, border: "1px solid var(--line-strong)", background: "#fff", fontSize: 13 }}
                    >
                      {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button type="button" className="btn btn--outline" style={{ height: 30, fontSize: 12, padding: "0 10px" }} onClick={() => setSelectedOrder(o)}>
                        Details
                      </button>
                      <button type="button" className="btn" style={{ height: 30, fontSize: 12, padding: "0 8px", background: "#8b2332", color: "#fff" }} onClick={() => deleteOrder(o.id)}>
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

      {selectedOrder && (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="modal__scrim" onClick={() => setSelectedOrder(null)} />
          <div className="modal__card" style={{ maxWidth: 650 }}>
            <button type="button" className="modal__close" onClick={() => setSelectedOrder(null)} aria-label="Close details">
              <Icon name="close" size={20} />
            </button>
            <div style={{ paddingBottom: 16, borderBottom: "1px solid var(--line)", marginBottom: 16 }}>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: 22 }}>Order #{selectedOrder.id}</h2>
              <p className="muted">Placed on {new Date(selectedOrder.createdAt).toLocaleString()}</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
              <div className="panel" style={{ padding: 16 }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>Customer Information</h3>
                <p><strong>Name:</strong> {selectedOrder.customer?.name}</p>
                <p><strong>Phone:</strong> {selectedOrder.customer?.phone}</p>
                <p><strong>Email:</strong> {selectedOrder.customer?.email}</p>
              </div>
              <div className="panel" style={{ padding: 16 }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>Shipping Address</h3>
                <p>{selectedOrder.customer?.address}</p>
                <p><strong>Emirate:</strong> {selectedOrder.customer?.emirate}, UAE</p>
                {selectedOrder.customer?.notes && <p><strong>Notes:</strong> {selectedOrder.customer.notes}</p>}
              </div>
            </div>

            <div className="panel" style={{ padding: 16, marginBottom: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 10 }}>Itemized Products</h3>
              <ul style={{ display: "grid", gap: 8 }}>
                {selectedOrder.items?.map((item: any, idx: number) => (
                  <li key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, borderBottom: "1px solid var(--line)", paddingBottom: 6 }}>
                    <span>
                      <strong>{item.slug}</strong> ({item.type}{item.type === "Stitched" ? `, Size ${item.size}` : ""}) × {item.qty}
                    </span>
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, paddingTop: 10, borderTop: "1px solid var(--line)", fontWeight: 600, fontSize: 16 }}>
                <span>Total Amount ({selectedOrder.payment}):</span>
                <span>{aed(selectedOrder.total)}</span>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}>
                <strong>Status:</strong>
                <select
                  value={selectedOrder.status || "Pending"}
                  onChange={(e) => updateStatus(selectedOrder.id, e.target.value)}
                  style={{ padding: "6px 12px", borderRadius: 4, border: "1px solid var(--line-strong)", background: "#fff", fontSize: 14 }}
                >
                  {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <button type="button" className="btn btn--dark" onClick={() => setSelectedOrder(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
