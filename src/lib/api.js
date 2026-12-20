const API_BASE_URL = import.meta.env.VITE_API_URL || "";

export async function apiRequest(path, { token, ...options } = {}) {
  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
      body:
        options.body && typeof options.body !== "string" && !(options.body instanceof FormData)
          ? JSON.stringify(options.body)
          : options.body,
    });
  } catch {
    throw new Error("Cannot connect to CRAT server. Please try again later.");
  }

  if (!response.ok) {
    let message = "The request could not be completed.";
    try {
      const payload = await response.json();
      if (payload.error) message = payload.error;
    } catch {
      // The server may return a non-JSON error response.
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}

export function submitWebsiteData(type, data) {
  return apiRequest("/api/submissions", {
    method: "POST",
    body: { type, data },
  });
}
