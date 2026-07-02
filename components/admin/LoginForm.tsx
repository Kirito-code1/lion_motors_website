"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        return;
      }
      const next = searchParams.get("next") || "/admin";
      router.push(next);
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm border border-line bg-steel p-8"
      >
        <p className="eyebrow mb-2">Lion Motors</p>
        <h1 className="font-display uppercase text-2xl mb-8">Admin Login</h1>

        <label className="flex flex-col gap-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-mute">
            Password
          </span>
          <input
            type="password"
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-steel-2 border border-line px-3 py-2.5 text-sm focus-ring focus:border-gold outline-none"
            placeholder="••••••••"
          />
        </label>

        {error && <p className="mt-4 text-sm text-rust">{error}</p>}

        <button
          type="submit"
          disabled={loading || password.length === 0}
          className="btn-gold w-full justify-center mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}
