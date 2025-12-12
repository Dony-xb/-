const BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

export async function api(path: string, init: RequestInit = {}) {
  const r = await fetch(BASE + path, { headers: { "Content-Type": "application/json", ...(init.headers || {}) }, ...init });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw j;
  return j;
}
