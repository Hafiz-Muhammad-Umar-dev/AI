import Link from "next/link";
import { getStoredOrders, getStoredProducts } from "@/lib/dataStorage";
import { aed } from "@/lib/format";

export default function AdminOverviewPage() {
  const orders = getStoredOrders();
  const products = getStoredProducts();

  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o: any) => !o.status || o.status === "Pending").length;
  const totalProducts = products.length;
  const recentOrders = orders.slice(0, 5);

  return (
    <div>
      <div className="admin-topbar">
        <div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 28 }}>Dashboard Overview</h1>
          <p className="muted">Welcome back. Here is what is happening with IMPRESSION UAE today.</p>
        </div>
        <Link href="/admin/orders" className="btn btn--dark">Manage Orders</Link>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <div className="val">{aed(totalRevenue)}</div>
        </div>
        <div className="stat-card">
          <h3>Total Orders</h3>
          <div className="val">{totalOrders}</div>
        </div>
        <div className="stat-card">
          <h3>Pending Orders</h3>
          <div className="val" style={{ color: "#8b2332" }}>{pendingOrders}</div>
        </div>
        <div className="stat-card">
          <h3>Total Products</h3>
          <div className="val">{totalProducts}</div>
        </div>
      </div>

      <div className="panel" style={{ marginTop: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ fontSize: 20 }}>Recent Orders</h2>
          <Link href="/admin/orders" className="link-btn">View All →</Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="empty">No orders placed yet.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Emirate</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o: any) => (
                  <tr key={o.id}>
                    <td><strong><Link href={`/admin/orders`} style={{ textDecoration: "underline" }}>#{o.id}</Link></strong></td>
                    <td>{o.customer?.name}</td>
                    <td>{o.customer?.emirate}</td>
                    <td><strong>{aed(o.total)}</strong></td>
                    <td>{o.payment}</td>
                    <td><span className="status">{o.status || "Pending"}</span></td>
                    <td>{new Date(o.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
