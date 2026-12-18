const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

let unauthorizedHandler = null;
let handlingUnauthorized = false;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = typeof handler === "function" ? handler : null;
}

export function resetUnauthorizedState() {
  handlingUnauthorized = false;
}

export class ApiError extends Error {
  constructor(message, status, payload) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

export async function api(path, { token, skipAuthRedirect = false, ...options } = {}) {
  if (!API_URL) throw new Error("Backend URL is not configured. Copy .env.example to .env.local and set NEXT_PUBLIC_API_URL.");
  let response;
  try {
    response = await fetch(`${API_URL}${path}`,
      {
        ...options,
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers }
      });
  } catch {
    throw new Error("Could not reach the WealthTrack API. Check that the backend is running and the URL is correct.");
  }

  const type = response.headers.get("content-type") || "";
  const payload = type.includes("application/json") ? await response.json() : null;

  if (!response.ok) {
    if (response.status === 401 && !skipAuthRedirect && token && unauthorizedHandler) {
      if (!handlingUnauthorized) {
        handlingUnauthorized = true;
        unauthorizedHandler();
      }
    }
    const details = payload?.errors?.join(" ");
    throw new ApiError(details || payload?.message || "The request could not be completed.", response.status, payload);
  }
  return payload;
}

export function fetchDashboard(token) {
  return api("/dashboard", { token });
}

export function fetchPortfolio(token) {
  return api("/portfolio", { token });
}
