/**
 * =============================================================================
 * Protected Route — src/routes/ProtectedRoute.jsx
 * =============================================================================
 *
 * A wrapper for <Route> that enforces authentication and optional role-based
 * access control.
 *
 * FEATURES:
 *   1. Shows a loading spinner while the initial silent-refresh resolves
 *      (prevents a flash of the login page on hard refresh).
 *   2. Redirects to /signing if no user is authenticated.
 *   3. Optionally restricts access to specific roles via `allowedRoles`.
 *      If the user's role is not in the list, an "Access Denied" screen
 *      is shown instead of the child routes.
 *
 * USAGE:
 *   // Any authenticated user
 *   <Route element={<ProtectedRoute />}>
 *     <Route path="/dashboard" element={<Dashboard />} />
 *   </Route>
 *
 *   // Admin only
 *   <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
 *     <Route path="/admin" element={<AdminPanel />} />
 *   </Route>
 *
 *   // Multiple roles
 *   <Route element={<ProtectedRoute allowedRoles={["admin", "manager"]} />}>
 *     <Route path="/reports" element={<Reports />} />
 *   </Route>
 * =============================================================================
 */

import { useAuth } from "@/auth/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

/**
 * @param {Object} props
 * @param {string[]} [props.allowedRoles] — optional whitelist of roles
 */
export const ProtectedRoute = ({ allowedRoles }) => {
  const { user, isLoading } = useAuth();

  // ---------------------------------------------------------------------------
  // 1. Loading state — wait for the silent refresh to finish
  // ---------------------------------------------------------------------------
  // Without this, a hard page refresh would briefly show the login page
  // because `user` is null until the refresh-token call resolves.
  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center h-screen"
        role="status"
        aria-label="Checking authentication"
      >
        <div className="flex flex-col items-center gap-3">
          {/* Simple animated spinner — no external dependency needed */}
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted-foreground border-t-primary" />
          <p className="text-sm text-muted-foreground">Loading…</p>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 2. Not authenticated — redirect to login
  // ---------------------------------------------------------------------------
  if (!user) {
    // `replace` prevents the login page from appearing in the back-button
    // history, which would be confusing for the user.
    return <Navigate to="/login" replace />;
  }

  // ---------------------------------------------------------------------------
  // 3. Role check (if `allowedRoles` was provided)
  // ---------------------------------------------------------------------------
  // `allowedRoles` is optional. If omitted, any authenticated user can access
  // the route. If provided, the user's `role` field must be in the array.
  if (allowedRoles && allowedRoles.length > 0) {
    const userRole = user.role; // e.g. "admin", "user", "manager"

    if (!userRole || !allowedRoles.includes(userRole)) {
      return (
        <div className="flex items-center justify-center h-screen">
          <div className="text-center space-y-3">
            <h1 className="text-2xl font-bold text-destructive">
              Access Denied
            </h1>
            <p className="text-muted-foreground">
              You don't have permission to access this page.
            </p>
            <p className="text-xs text-muted-foreground">
              Required role: {allowedRoles.join(" or ")} — Your role:{" "}
              {userRole || "none"}
            </p>
          </div>
        </div>
      );
    }
  }

  // ---------------------------------------------------------------------------
  // 4. Authorized — render the child routes
  // ---------------------------------------------------------------------------
  return <Outlet />;
};