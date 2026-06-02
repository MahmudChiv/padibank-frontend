"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { logout as logoutApi } from "@/lib/api";

interface User {
  id: string;
  name: string;
  phone: string;
  balance: number;
}

interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Load user from localStorage on app start
    const stored = localStorage.getItem("accessToken");
    if (stored && stored !== "undefined") {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("accessToken"); // clear bad data
      }
    }
    setIsLoading(false);
  }, []);

  const logout = async () => {
    await logoutApi();
    localStorage.removeItem("accessToken");
    setUser(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, setUser, isLoading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
