import axios from "axios";

const api = axios.create({
  baseURL: "https://padibank-production.up.railway.app/",
  withCredentials: true, // sends cookies automatically
});

interface SignupPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  pin: string;
  password: string;
}

// Auth
export const register = (formData: SignupPayload) =>
  api.post("/auth/register", formData);

export const verifyEmail = (otp: string) => api.post("/auth/email", { otp });
export const login = (phone: string, pin: string) =>
  api.post("/auth/login", { phone, pin });

export const logout = () => api.post("/auth/logout");

// Banking
export const getBalance = () => api.get("/banking/balance");

export const transfer = (receiverName: string, amount: number) =>
  api.post("/banking/transfer", { receiverName, amount });

export const getHistory = () => api.get("/banking/history");

// Voice
export const voiceChat = (formData: FormData) =>
  api.post("/voice/chat", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export default api;
