"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

export default function LandingPage() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (user) router.push("/dashboard");
  }, [user]);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      {/* Nav */}
      <nav className="flex justify-between items-center px-8 py-6">
        <span className="text-2xl font-black text-green-400">PadiBank 🏦</span>
        <button
          onClick={() => router.push("/login")}
          className="border border-green-400 text-green-400 px-5 py-2 rounded-full text-sm hover:bg-green-400 hover:text-black transition"
        >
          Login
        </button>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
          Banking that
          <span className="text-green-400"> speaks </span>
          your language
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mb-10">
          Check your balance, send money, and manage your finances — all with
          your voice. In English, Pidgin, or whatever feels natural.
        </p>
        <button
          onClick={() => router.push("/register")}
          className="bg-green-400 text-black font-bold px-8 py-4 rounded-full text-lg hover:bg-green-300 transition"
        >
          Get Started →
        </button>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-8 pb-20 max-w-5xl mx-auto w-full">
        {[
          {
            icon: "🎙️",
            title: "Voice First",
            desc: "Just speak — PadiBank understands Nigerian English and Pidgin",
          },
          {
            icon: "⚡",
            title: "Instant Transfers",
            desc: "Send money to any padi in seconds, no stress",
          },
          {
            icon: "🔒",
            title: "Secure",
            desc: "Your money is safe with PIN protection and encrypted sessions",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6"
          >
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="font-bold text-lg mb-2">{f.title}</h3>
            <p className="text-gray-400 text-sm">{f.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
