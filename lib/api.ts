import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  withCredentials: true, // sends cookies automatically
});

// Auth
export const login = (phone: string, pin: string) =>
  api.post('/auth/login', { phone, pin });

export const logout = () =>
  api.post('/auth/logout');

// Banking
export const getBalance = () =>
  api.get('/banking/balance');

export const transfer = (receiverName: string, amount: number) =>
  api.post("/banking/transfer", { receiverName, amount });

export const getHistory = () =>
  api.get('/banking/history');

// Voice
export const voiceChat = (formData: FormData) =>
  api.post('/voice/chat', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export default api;