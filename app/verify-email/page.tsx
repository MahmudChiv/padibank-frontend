"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { verifyEmail } from "@/lib/api";

export default function VerifyEmailPage() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) {
      setError("Please enter the OTP sent to your email");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { data } = await verifyEmail(otp);
      console.log("Verification response:", data);
      
      // Assuming success leads to dashboard
      router.push("/dashboard");
    } catch (err: unknown) {
      console.error("Verification error:", err);
      const errorMessage = (err as { response?: { data?: { message?: string } } }).response?.data?.message || "Verification failed. Please check the OTP.";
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
          <p className="text-gray-400 text-sm mt-2">Verify your email, padi</p>
        </div>

        {/* Form */}
        <form onSubmit={handleVerify} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex flex-col gap-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">
              OTP Code
            </label>
            <input
              type="text"
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-green-400 text-center text-2xl tracking-widest"
              maxLength={6}
            />
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-green-400 text-black font-bold py-3 rounded-xl hover:bg-green-300 transition disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {loading ? "Verifying..." : "Verify Email"}
          </button>

          <p className="text-center text-sm text-gray-400 mt-4">
            Didn&apos;t get a code?{" "}
            <button type="button" className="text-green-400 hover:underline">
              Resend
            </button>
          </p>
        </form>
      </div>
    </main>
  );
}
