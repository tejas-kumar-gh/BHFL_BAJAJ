/**
 * api.js - Axios service layer for BFHL API communication
 * Uses VITE_API_URL env variable — never hardcodes localhost
 */

import axios from 'axios';

// ── Base URL from environment variable ──────────────────────────────────────
const BASE_URL = import.meta.env.VITE_API_URL || '';

if (!BASE_URL) {
  console.warn(
    '[BFHL API] VITE_API_URL is not set. ' +
    'Create a .env file with VITE_API_URL=https://your-render-app.onrender.com'
  );
}

// ── Axios instance ───────────────────────────────────────────────────────────
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000, // 30s — Render free tier can cold-start slowly
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Request interceptor (logging in dev) ─────────────────────────────────────
apiClient.interceptors.request.use(
  (config) => {
    if (import.meta.env.DEV) {
      console.log(`[API] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor ─────────────────────────────────────────────────────
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Unknown error occurred';
    return Promise.reject(new Error(message));
  }
);

// ── API Functions ────────────────────────────────────────────────────────────

/**
 * POST /bfhl — Process hierarchy data
 * @param {string[]} data - Array of edge strings like ["A->B", "A->C"]
 * @returns {Promise<object>} - Full hierarchy analysis result
 */
export const processBfhl = async (data) => {
  const response = await apiClient.post('/bfhl', { data });
  return response.data;
};

/**
 * GET / — Health check
 * @returns {Promise<object>}
 */
export const healthCheck = async () => {
  const response = await apiClient.get('/');
  return response.data;
};

export default apiClient;
