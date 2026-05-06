const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000/api/v1";

export type ApiResponse<T> = {
  code: number;
  message: string;
  data: T;
  request_id: string;
};

const ACCESS_TOKEN_KEY = "young_access_token";
const REFRESH_TOKEN_KEY = "young_refresh_token";

export const authStore = {
  getAccessToken: () => localStorage.getItem(ACCESS_TOKEN_KEY) ?? "",
  getRefreshToken: () => localStorage.getItem(REFRESH_TOKEN_KEY) ?? "",
  setTokens: (accessToken: string, refreshToken: string) => {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  },
  clear: () => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  },
};

async function request<T>(path: string, init: RequestInit, retry = true): Promise<T> {
  const token = authStore.getAccessToken();
  const headers = new Headers(init.headers ?? {});
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${API_BASE}${path}`, { ...init, headers });
  const json = (await response.json()) as ApiResponse<T>;

  if (response.status === 401 && retry && authStore.getRefreshToken()) {
    const ok = await refreshToken();
    if (ok) return request<T>(path, init, false);
    authStore.clear();
    window.location.href = "/";
    throw new Error("登录状态已失效，请重新登录");
  }

  if (!response.ok || json.code !== 0) {
    throw new Error(json.message || "请求失败");
  }
  return json.data;
}

async function refreshToken(): Promise<boolean> {
  const refreshToken = authStore.getRefreshToken();
  if (!refreshToken) return false;
  const response = await fetch(`${API_BASE}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });
  if (!response.ok) return false;
  const json = (await response.json()) as ApiResponse<{ access_token: string; refresh_token: string }>;
  if (json.code !== 0 || !json.data) return false;
  authStore.setTokens(json.data.access_token, json.data.refresh_token);
  return true;
}

export async function httpGet<T>(path: string): Promise<T> {
  return request<T>(path, { method: "GET" });
}

export async function httpPost<T>(path: string, body: unknown): Promise<T> {
  return request<T>(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export async function httpPatch<T>(path: string, body: unknown): Promise<T> {
  return request<T>(path, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
