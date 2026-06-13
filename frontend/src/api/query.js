import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "";

export async function sendQuery(question, history = []) {
  const res = await axios.post(`${BASE}/query`, { question, history });
  return res.data;
}
