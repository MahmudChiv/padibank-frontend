"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getHistory } from "@/lib/api";
import Navbar from "@/components/Navbar";
import FloatingMic from "@/components/FloatingMic";

export default function HistoryPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) router.push("/login");
  }, [user, isLoading]);

  useEffect(() => {
    if (!user) return;
    getHistory()
      .then((res) => setTransactions(res.data.transactions || []))
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false));
  }, [user]);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="max-w-2xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold mb-8">Transaction History 📋</h2>

        {loading ? (
          <p className="text-green-400 animate-pulse">Loading...</p>
        ) : transactions.length === 0 ? (
          <p className="text-gray-500">No transactions yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {transactions.map((t) => (
              <div
                key={t.id}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 flex justify-between items-center"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                      t.type === "CREDIT" ? "bg-green-900" : "bg-red-900"
                    }`}
                  >
                    {t.type === "CREDIT" ? "↓" : "↑"}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t.description}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(t.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`font-bold ${
                      t.type === "CREDIT" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {t.type === "CREDIT" ? "+" : "-"}₦
                    {t.amount.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500">{t.type}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <FloatingMic />
    </div>
  );
}
