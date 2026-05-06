/**
 * Configure your Python Backend URL here.
 * You can also use process.env.NEXT_PUBLIC_API_URL to load this dynamically based on environments.
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

interface FetchOptions extends RequestInit {
  // You can extend native Fetch options here if needed
}

/**
 * A robust, native fetch wrapper that replaces Axios.
 * Automatically handles JSON parsing, Authorization headers, and global errors.
 */
export async function apiClient<T = unknown>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  // Initialize standard headers
  const headers = new Headers(options.headers || {});
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  // Request Interception: Automatically inject Authorization token if it exists
  // Note: In Next.js, reading from localStorage must happen on the client-side.
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("auth_token"); // Adjust based on your auth storage logic
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  // Execute native fetch
  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Response Interception: Globally handle API errors
  if (!response.ok) {
    if (response.status === 401) {
      // Logic to handle unauthorized errors globally (e.g., redirect to login)
      console.warn("Unauthorized access - redirecting or clearing token...");
      // e.g., window.location.href = "/login";
    }
    
    // Attempt to extract the server's error message, otherwise fallback to status text
    const errorBody = await response.text().catch(() => null);
    throw new Error(`API Error: ${response.status} ${response.statusText} - ${errorBody}`);
  }

  // If the response is a 204 No Content, there's nothing to parse
  if (response.status === 204) {
    return {} as T;
  }

  // Automatically parse JSON
  return response.json();
}
