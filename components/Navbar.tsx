"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const links = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/transfer", label: "Transfer" },
    { href: "/history", label: "History" },
    { href: "/voice", label: "🎙️ Voice" },
  ];

  return (
    <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
      <span
        onClick={() => router.push("/dashboard")}
        className="text-xl font-black text-green-400 cursor-pointer"
      >
        PadiBank 🏦
      </span>

      <div className="hidden md:flex gap-6">
        {links.map((link) => (
          <button
            key={link.href}
            onClick={() => router.push(link.href)}
            className={`text-sm transition ${
              pathname === link.href
                ? "text-green-400 font-semibold"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {link.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-400 hidden md:block">
          {user?.name}
        </span>
        <button
          onClick={logout}
          className="text-sm border border-zinc-700 px-4 py-2 rounded-full text-gray-400 hover:text-white hover:border-zinc-500 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
