"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { login } from "@/lib/api";
import Link from "next/link";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    if (!phone || !pin) {
      setError("Please enter your phone number and PIN");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { data } = await login(phone, pin);
      console.log("Login response:", data);

      // Save user to context and localStorage
      if (data.user) {
        localStorage.setItem("accessToken", JSON.stringify(data.user));
        setUser(data.user);
      }

      router.push("/dashboard");
    } catch (err: unknown) {
      console.error("Login error:", err);
      const errorMessage = (err as { response?: { data?: { message?: string } } }).response?.data?.message || "Login failed. Check your details.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-green-400">PadiBank 🏦</h1>
          <p className="text-gray-400 text-sm mt-2">Welcome back, padi</p>
        </div>

        {/* Form */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex flex-col gap-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="08012345678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-green-400"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-1 block">PIN</label>
            <input
              type="password"
              placeholder="••••"
              maxLength={8}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-green-400"
            />
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="bg-green-400 text-black font-bold py-3 rounded-xl hover:bg-green-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-sm text-gray-400 mt-2">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-green-400 hover:underline">
              Register
            </Link>
          </p>
        </div>

        {/* Test credentials hint */}
        <p className="text-center text-zinc-600 text-xs mt-6">
          Test: 08012345678 / PIN: 1234
        </p>
      </div>
    </main>
  );
}
