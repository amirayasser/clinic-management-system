/**
 * =============================================================================
 * Application Entry Point — src/main.jsx
 * =============================================================================
 *
 * PROVIDER ORDER (outermost → innermost):
 *   1. StrictMode    — React development checks
 *   2. BrowserRouter — routing context (must wrap AuthProvider so it can
 *                      use `useNavigate` for logout redirect)
 *   3. AuthProvider  — auth state (user, tokens, login/logout)
 *   4. Redux Provider — global state store
 *   5. App           — the actual application
 *
 * WHY AuthProvider IS INSIDE BrowserRouter:
 *   AuthContext uses `useNavigate()` to redirect to /signing on logout.
 *   `useNavigate` requires a router context to exist above it in the tree.
 *   Placing AuthProvider outside BrowserRouter would cause a runtime error.
 * =============================================================================
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import App from "./app/App.jsx";
import "./index.css";
import { store } from "./store/index.js";
import { AuthProvider } from "./auth/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Provider store={store}>
          <App />
        </Provider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
