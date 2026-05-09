/**
 * Axios-based API client.
 *
 * The base URL defaults to /api so that the Vite dev-server proxy (configured
 * in vite.config.ts) forwards requests to the Django backend running on
 * http://localhost:8000.
 *
 * For production builds set VITE_API_BASE_URL to the full backend URL.
 */

import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";

const BASE_URL: string =
	(import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "/api";

const axiosInstance: AxiosInstance = axios.create({
	baseURL: BASE_URL,
	timeout: 30_000,
	headers: {
		"Content-Type": "application/json",
	},
	withCredentials: true,
});

// ── Request interceptor ────────────────────────────────────────────────────
axiosInstance.interceptors.request.use(
	(config) => config,
	(error) =>
		Promise.reject(
			error instanceof Error ? error : new Error(String(error)),
		),
);

// ── Response interceptor ───────────────────────────────────────────────────
// Unwrap the .data layer so callers receive the response body directly.
axiosInstance.interceptors.response.use(
	(response) => response.data,
	(error) => {
		const message: string =
			(error.response?.data as { error?: string } | undefined)?.error ??
			(error instanceof Error ? error.message : "Unknown error");
		return Promise.reject(new Error(message));
	},
);

export const api = {
	get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		return axiosInstance.get(url, config);
	},
	post<T>(
		url: string,
		data?: unknown,
		config?: AxiosRequestConfig,
	): Promise<T> {
		return axiosInstance.post(url, data, config);
	},
	put<T>(
		url: string,
		data?: unknown,
		config?: AxiosRequestConfig,
	): Promise<T> {
		return axiosInstance.put(url, data, config);
	},
	patch<T>(
		url: string,
		data?: unknown,
		config?: AxiosRequestConfig,
	): Promise<T> {
		return axiosInstance.patch(url, data, config);
	},
	delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		return axiosInstance.delete(url, config);
	},
};

export default axiosInstance;
