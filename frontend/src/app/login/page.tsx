"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { API_BASE } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, device_name: "School ERP Web" })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.message || "Unable to sign in. Check your details and API connection.");
      sessionStorage.setItem("school_erp_token", payload.token);
      sessionStorage.setItem("school_erp_user", JSON.stringify(payload.user));
      router.push("/students");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="auth-shell"><form className="auth-card" onSubmit={submit}>
    <Link href="/" className="auth-back">← Back to dashboard</Link>
    <div className="brand auth-brand"><span className="brand-mark">S</span><span>School<span className="brand-light">ERP</span></span></div>
    <span className="eyebrow">SECURE WORKSPACE</span><h1>Welcome back</h1><p className="auth-copy">Sign in with your school administrator account.</p>
    <label>Email address<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@school.edu.np"/></label>
    <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password"/></label>
    {error && <p className="form-error">{error}</p>}
    <button className="primary-button" disabled={busy}>{busy ? "Signing in..." : "Sign in to School ERP"}</button>
    <p className="api-hint">API: {API_BASE}</p>
  </form></main>;
}
