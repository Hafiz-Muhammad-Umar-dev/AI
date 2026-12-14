"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { useEffect, useState, type ReactNode } from "react";

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch {
      setLoggingOut(false);
    }
  };

  const navItems = [
    { href: "/admin", label: "Overview", icon: "home" },
    { href: "/admin/orders", label: "Orders", icon: "bag" },
    { href: "/admin/products", label: "Products", icon: "search" },
  ];

  return (
    <>
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <span>ImpressionFaishon</span>
          <span style={{ fontSize: 11, background: "#c3a56b", color: "#1c1b19", padding: "2px 6px", borderRadius: 4, fontWeight: 700 }}>ADMIN</span>
        </div>
        <nav className="admin-nav">
          {navItems.map((n) => {
            const active = pathname === n.href;
            return (
              <Link key={n.href} href={n.href} className={active ? "active" : undefined}>
                <Icon name={n.icon === "home" ? "check" : n.icon === "bag" ? "bag" : "search"} size={18} />
                <span>{n.label}</span>
              </Link>
            );
          })}
        </nav>
        <div style={{ padding: 16, borderTop: "1px solid #333", display: "grid", gap: 8 }}>
          <Link href="/" target="_blank" className="btn btn--outline" style={{ borderColor: "#444", color: "#e4ded2", justifyContent: "center", fontSize: 13 }}>
            View Store ↗
          </Link>
          <button type="button" onClick={handleLogout} className="btn" style={{ background: "#4a1c22", color: "#fff", justifyContent: "center", fontSize: 13 }} disabled={loggingOut}>
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      <main className="admin-content">
        {children}
      </main>
    </>
  );
}
