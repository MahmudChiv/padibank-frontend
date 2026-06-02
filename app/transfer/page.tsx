"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { transfer } from "@/lib/api";
import Navbar from "@/components/Navbar";
import FloatingMic from "@/components/FloatingMic";

export default function TransferPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isLoading && !user) router.push("/login");
  }, [user, isLoading]);

  const handleTransfer = async () => {
    if (!recipient || !amount) {
      setMessage("Please fill in all fields");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const { data } = await transfer(recipient, Number(amount));
      setMessage(data.message);
      setStatus(data.success ? "success" : "error");
      if (data.success) {
        setRecipient("");
        setAmount("");
      }
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Transfer failed");
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="max-w-md mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold mb-8">Send Money 💸</h2>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex flex-col gap-5">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">
              Recipient Name
            </label>
            <input
              type="text"
              placeholder="e.g. Emeka"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-green-400"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-1 block">
              Amount (₦)
            </label>
            <input
              type="number"
              placeholder="e.g. 5000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-green-400"
            />
          </div>

          {message && (
            <div
              className={`text-sm px-4 py-3 rounded-xl ${
                status === "success"
                  ? "bg-green-900 text-green-300"
                  : "bg-red-900 text-red-300"
              }`}
            >
              {message}
            </div>
          )}

          <button
            onClick={handleTransfer}
            disabled={status === "loading"}
            className="bg-green-400 text-black font-bold py-3 rounded-xl hover:bg-green-300 transition disabled:opacity-50"
          >
            {status === "loading" ? "Processing..." : "Send Money"}
          </button>
        </div>
      </main>

      <FloatingMic />
    </div>
  );
}
