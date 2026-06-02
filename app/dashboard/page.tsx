"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getBalance, getHistory } from "@/lib/api";
import Navbar from "@/components/Navbar";
import FloatingMic from "@/components/FloatingMic";

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [balance, setBalance] = useState<number | null>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) {
      console.log(`No user${user} or not loading ${isLoading}`)
      router.push("/login");
    }
  }, [user, isLoading]);

  useEffect(() => {
    if (!user) return;
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const [balRes, histRes] = await Promise.all([getBalance(), getHistory()]);
      setBalance(balRes.data.balance);
      setTransactions(histRes.data.transactions || []);
    } catch {
      router.push("/login");
    } finally {
      setLoading(false);
    }
  };

  if (isLoading || loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-green-400 text-xl animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-10">
        {/* Greeting */}
        <h2 className="text-2xl font-bold mb-8">
          Welcome back, <span className="text-green-400">{user?.name}</span> 👋
        </h2>

        {/* Balance Card */}
        <div className="bg-linear-to-br from-green-500 to-green-700 rounded-3xl p-8 mb-8">
          <p className="text-green-100 text-sm mb-2">Total Balance</p>
          <h1 className="text-5xl font-black">
            ₦{balance?.toLocaleString() ?? "---"}
          </h1>
          <p className="text-green-100 text-sm mt-3">{user?.phone}</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: "💸", label: "Send Money", href: "/transfer" },
            { icon: "📋", label: "History", href: "/history" },
            { icon: "🎙️", label: "Voice", href: "/voice" },
            { icon: "👤", label: "Profile", href: "#" },
          ].map((action) => (
            <button
              key={action.label}
              onClick={() => router.push(action.href)}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-col items-center gap-2 hover:border-green-400 transition"
            >
              <span className="text-2xl">{action.icon}</span>
              <span className="text-sm text-gray-300">{action.label}</span>
            </button>
          ))}
        </div>

        {/* Recent Transactions */}
        <div>
          <h3 className="text-lg font-bold mb-4">Recent Transactions</h3>
          {transactions.length === 0 ? (
            <p className="text-gray-500 text-sm">No transactions yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {transactions.map((t) => (
                <div
                  key={t.id}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 flex justify-between items-center"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xl">
                      {t.type === "CREDIT" ? "🟢" : "🔴"}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{t.description}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(t.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`font-bold ${
                      t.type === "CREDIT" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {t.type === "CREDIT" ? "+" : "-"}₦
                    {t.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <FloatingMic />
    </div>
  );
}
