/**
 * =============================================================================
 * Central Axios Instance — src/services/api.js
 * =============================================================================
 *
 * WHY A CENTRAL INSTANCE?
 * Every API call in the app imports this single Axios instance so that:
 *   1. The base URL is configured once (from VITE_API_BASE_URL).
 *   2. The access token is attached automatically to every request.
 *   3. Expired-token handling is done in ONE place, not scattered across
 *      every component that makes an API call.
 *
 * SECURITY NOTES:
 *   - `withCredentials: true` tells the browser to send the HttpOnly
 *     refresh-token cookie on every request to the API. The cookie is
 *     never accessible from JavaScript (XSS-safe).
 *   - The access token is read from an in-memory getter function
 *     (`getAccessToken`) — never from localStorage or sessionStorage.
 *
 * TOKEN REFRESH STRATEGY:
 *   - When a 401 is received the interceptor attempts a silent refresh.
 *   - A mutex (`isRefreshing` + `failedQueue`) ensures that if multiple
 *     requests fail at the same time, only ONE refresh call is made.
 *     All other requests wait in a queue and are retried once the new
 *     token arrives.
 *   - If the refresh itself fails (e.g. refresh token expired), the user
 *     is logged out immediately.
 * =============================================================================
 */

import axios from "axios";

// ---------------------------------------------------------------------------
// Instance creation
// ---------------------------------------------------------------------------
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,

  // CRITICAL: tells the browser to include cookies (the HttpOnly refresh
  // token) with every cross-origin request to our API.
  withCredentials: true,
});

// ---------------------------------------------------------------------------
// Auth bridge — filled in by AuthContext at runtime
// ---------------------------------------------------------------------------
// These functions are set by AuthContext so the interceptor can read the
// current access token and trigger logout without creating a circular
// dependency between this module and React context.
let _getAccessToken = () => null;
let _setAccessToken = () => {};
let _onLogout = () => {};

/**
 * Called once by AuthContext on mount to wire up the auth bridge.
 * This avoids importing React context into a plain JS module.
 */
export function setAuthBridge({ getAccessToken, setAccessToken, onLogout }) {
  _getAccessToken = getAccessToken;
  _setAccessToken = setAccessToken;
  _onLogout = onLogout;
}

// ---------------------------------------------------------------------------
// Request interceptor — attach the access token
// ---------------------------------------------------------------------------
api.interceptors.request.use(
  (config) => {
    const token = _getAccessToken();

    if (token) {
      // Standard JWT bearer scheme — the server reads this header
      // to authenticate the request.
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// ---------------------------------------------------------------------------
// Response interceptor — handle 401 + silent refresh
// ---------------------------------------------------------------------------

/** Mutex: is a refresh currently in-flight? */
let isRefreshing = false;

/**
 * Queue of { resolve, reject } callbacks for requests that arrived
 * while a refresh was already in progress. Once the refresh completes
 * they are all resolved (or rejected) together.
 */
let failedQueue = [];

/**
 * Process every queued request: either retry with the new token
 * or reject if the refresh failed.
 */
const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });
  failedQueue = [];
};

api.interceptors.response.use(
  // Happy path — just pass through.
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    // -----------------------------------------------------------------------
    // Only handle 401 (Unauthorized) and only retry once per request.
    // `_retry` is a custom flag we set to prevent infinite loops.
    // -----------------------------------------------------------------------
    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    // Don't try to refresh if the failing request IS the refresh call
    // (prevents infinite loop when the refresh token itself is invalid).
    if (originalRequest.url?.includes("/auth/refresh-token")) {
      _onLogout();
      return Promise.reject(error);
    }

    // Mark so we don't retry this specific request again.
    originalRequest._retry = true;

    // -----------------------------------------------------------------------
    // If a refresh is already in progress, queue this request.
    // -----------------------------------------------------------------------
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then((token) => {
        originalRequest.headers.Authorization = `Bearer ${token}`;
        return api(originalRequest);
      });
    }

    // -----------------------------------------------------------------------
    // No refresh in progress — start one.
    // -----------------------------------------------------------------------
    isRefreshing = true;

    try {
      // The refresh endpoint reads the HttpOnly cookie automatically
      // (withCredentials is true). No token is sent in the body — this
      // is the whole point of HttpOnly cookies.
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/auth/refresh-token`,
        {},
        { withCredentials: true },
      );

      const newToken = data.accessToken;

      // Store the new access token in memory via the auth bridge.
      _setAccessToken(newToken);

      // Retry all queued requests with the fresh token.
      processQueue(null, newToken);

      // Retry the original request that triggered the refresh.
      originalRequest.headers.Authorization = `Bearer ${newToken}`;
      return api(originalRequest);
    } catch (refreshError) {
      // Refresh failed — token is expired or revoked.
      // Reject all queued requests and log the user out.
      processQueue(refreshError, null);
      _onLogout();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);

export default api;
