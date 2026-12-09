const API_BASE = "http://localhost:3010/api";

export async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.message || "發生錯誤，請稍後再試");
  }
  return body;
}

export function getGalaxies(options) {
  return apiFetch("/galaxies", options);
}
