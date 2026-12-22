"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (localStorage.getItem("isLoggedIn") === "true") {
      router.replace("/dashboard");
    }
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Akun demo sementara untuk testing di PC & Android
    if (email === "admin@finance.app" && password === "123456") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);
      router.push("/dashboard");
    } else {
      setError("Email atau password salah. Coba: admin@finance.app / 123456");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-white text-center">
          Finance App
        </h1>
        <p className="text-sm text-slate-400 text-center mt-1 mb-6">
          Masuk ke dashboard keuangan kamu
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@finance.app"
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="123456"
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {error && (
            <p className="text-sm text-rose-400 bg-rose-950/50 border border-rose-800 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] transition py-2.5 font-semibold text-white cursor-pointer"
          >
            Masuk
          </button>
        </form>

        <p className="text-xs text-slate-500 text-center mt-6">
          Akun demo: <span className="text-slate-300">admin@finance.app</span> /{" "}
          <span className="text-slate-300">123456</span>
        </p>
      </div>
    </main>
  );
}