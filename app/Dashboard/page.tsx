"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!loggedIn) {
      router.replace("/");
    } else {
      setUserEmail(localStorage.getItem("userEmail") || "User");
      setReady(true);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    router.push("/");
  };

  if (!ready) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur px-4 sm:px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">Dashboard</h1>
          <p className="text-xs text-slate-400">{userEmail}</p>
        </div>
        <button
          onClick={handleLogout}
          className="rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-sm font-medium transition cursor-pointer"
        >
          Keluar
        </button>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
            <p className="text-sm text-slate-400">Saldo Saat Ini</p>
            <p className="text-2xl font-bold text-emerald-400 mt-1">
              Rp 12.500.000
            </p>
          </div>
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
            <p className="text-sm text-slate-400">Pemasukan Bulan Ini</p>
            <p className="text-2xl font-bold text-white mt-1">
              Rp 8.000.000
            </p>
          </div>
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
            <p className="text-sm text-slate-400">Pengeluaran Bulan Ini</p>
            <p className="text-2xl font-bold text-rose-400 mt-1">
              Rp 3.250.000
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <h2 className="text-base font-semibold mb-2">Transaksi Terakhir</h2>
          <p className="text-sm text-slate-400">
            Layout ini sudah responsif untuk layar PC maupun Android. Nanti kita
            bisa tambahkan form catat transaksi & database asli di sini.
          </p>
        </div>
      </main>
    </div>
  );
}