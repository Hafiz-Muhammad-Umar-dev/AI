import { cookies } from "next/headers";
import { AdminShell } from "./AdminShell";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const auth = cookieStore.get("admin_auth");

  return (
    <div className="admin-root">
      <style>{`
        .admin-root { display: flex; min-height: 100vh; background: #f4f0e8; font-family: var(--sans); color: var(--ink); }
        .admin-sidebar { width: 260px; background: #1c1b19; color: #e4ded2; display: flex; flex-direction: column; border-right: 1px solid #333; position: fixed; top: 0; bottom: 0; left: 0; z-index: 50; }
        .admin-logo { padding: 24px 20px; font-family: var(--serif); font-size: 22px; letter-spacing: .15em; color: #fff; border-bottom: 1px solid #333; display: flex; align-items: center; justify-content: space-between; }
        .admin-nav { padding: 20px 12px; display: grid; gap: 6px; flex: 1; }
        .admin-nav a { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 6px; color: #b9b2a3; font-size: 14.5px; transition: all .15s; }
        .admin-nav a:hover, .admin-nav a.active { background: #2a2927; color: #fff; }
        .admin-content { margin-left: 260px; flex: 1; padding: 32px; max-width: calc(100vw - 260px); overflow-y: auto; }
        .admin-topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 28px; padding-bottom: 16px; border-bottom: 1px solid var(--line-strong); }
        .admin-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 28px; }
        .stat-card { background: var(--paper); border: 1px solid var(--line); border-radius: 8px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,.04); }
        .stat-card h3 { font-size: 13.5px; color: var(--muted); font-family: var(--sans); font-weight: 500; margin-bottom: 6px; }
        .stat-card .val { font-size: 28px; font-family: var(--serif); font-weight: 600; color: var(--navy); }
        .admin-table { width: 100%; border-collapse: collapse; background: var(--paper); border-radius: 8px; overflow: hidden; border: 1px solid var(--line); box-shadow: 0 1px 3px rgba(0,0,0,.04); }
        .admin-table th, .admin-table td { padding: 14px 16px; text-align: left; border-bottom: 1px solid var(--line); font-size: 14px; }
        .admin-table th { background: #f7f3ea; font-family: var(--serif); font-weight: 600; color: #444; }
        .admin-table tr:hover { background: #fdfbf7; }
        @media (max-width: 900px) {
          .admin-sidebar { width: 70px; }
          .admin-logo span, .admin-nav span { display: none; }
          .admin-content { margin-left: 70px; max-width: calc(100vw - 70px); padding: 16px; }
          .admin-stats { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
      <AdminShell>{children}</AdminShell>
    </div>
  );
}
