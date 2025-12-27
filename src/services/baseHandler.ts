import axios, { AxiosRequestConfig, AxiosResponse } from "axios";

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1").replace(/\/$/, "");

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/`,
  timeout: 10000,
});

// Add request interceptor to include auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const baseHandler = async <T>(config: AxiosRequestConfig): Promise<T> => {
  try {
    const response: AxiosResponse<T> = await apiClient(config);
    return response.data; // Return the response data
  } catch (error: any) {
    if (error.response) {
      // Handle HTTP errors
      const { status, data } = error.response;
      const method = String(error?.config?.method ?? config?.method ?? "").toUpperCase();
      const url = String(error?.config?.url ?? config?.url ?? "");
      console.error(`Error ${status} (${method} ${url}):`, data);

      if (status === 401) {
        try {
          localStorage.removeItem('token');
        } catch {

        }
        throw new Error("Unauthorized. Please login again.");
      }

      const message =
        (typeof data?.message === "string" && data.message.trim().length > 0 ? data.message : null) ||
        (typeof data?.error === "string" && data.error.trim().length > 0 ? data.error : null) ||
        (typeof error?.response?.statusText === "string" && error.response.statusText.trim().length > 0 ? error.response.statusText : null) ||
        "An error occurred";

      throw new Error(message);
    } else if (error.request) {
      // Handle network errors
      console.error("Network error:", error.request);
      throw new Error("Network error. Please try again.");
    } else {
      // Handle other errors
      console.error("Error:", error.message);
      throw new Error(error.message || "An unexpected error occurred");
    }
  }
};