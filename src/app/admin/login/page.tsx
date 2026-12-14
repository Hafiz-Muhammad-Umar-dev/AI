"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        const d = await res.json();
        setError(d.error || "Invalid password");
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#f8f5ef", padding: 20 }}>
      <div className="auth" style={{ width: "100%", maxWidth: 400 }}>
        <div style={{ textAlign: "center", marginBottom: 24, paddingTop: 20 }}>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 32, letterSpacing: ".1em" }}>IMPRESSION</h1>
          <p className="muted" style={{ marginTop: 4 }}>Admin Dashboard Login</p>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <label>
            Admin Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (default: admin123)"
              required
              autoFocus
            />
          </label>
          {error && <p className="form__note" role="alert">{error}</p>}
          <button type="submit" className="btn btn--dark btn--block btn--lg" disabled={loading} style={{ marginTop: 10 }}>
            {loading ? "Logging in..." : "Login to Admin"}
          </button>
        </form>
      </div>
    </div>
  );
}
