// the goal of this file is to store the user information and token and login and logout

import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser, loginRequest } from "./authService";
import { getStoredToken, removeToken, storeToken } from "./token";

const AuthContext = createContext(null);


export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(!!getStoredToken());
  // `isLoading` prevents the app from flashing the login page while we
  // check if the user has a valid refresh-token cookie on first load.
  const [isLoading, setIsLoading] = useState(true);
  // In-memory storage for the short-lived access token.
  // const accessTokenRef = useRef(null);

  const [authInitialized,setAuthInitialized] = useState(false);


  // ------------------------------ methods -------------------------------------------

  // --------------- login --------------------
  const login = async (credentials) => {
    try {
      const loginData = await loginRequest(credentials);
      console.log('loginData',loginData)
      storeToken(loginData?.accessToken);

      const currentUSer = await getCurrentUser();
      setUser(currentUSer);
      setIsAuthenticated(true);
      setIsLoading(false);

      return { success: true };

    } catch (error) {
      setIsLoading(false);
      return { success: false, error };
    }
  };

  // --------------- logout --------------------
  const logout = () => {
    console.log('before logout',localStorage.getItem("access_token"));
    removeToken();
    console.log('after logout',localStorage.getItem("access_token"));
    setUser(null);
    setIsAuthenticated(false);
    window.location.href = "/login";

  };

  // --------------- initialize auth --------------------
  const initializeAuth = async () => {
    console.log("initialize start");
    const token = getStoredToken();
    if (!token) {
      console.log("no token");
      setIsLoading(false);
      setAuthInitialized(true);
      return;
    }

    try {
      console.log("token exists");
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      setIsAuthenticated(true);

    } catch (error) {
      // token is invalid or expired, remove it and reset auth state
      removeToken();
      setUser(null);
      setIsAuthenticated(false);

    } finally {
      console.log("finished");
      setIsLoading(false);
      setAuthInitialized(true);
    }

  };

  useEffect(() => {
    initializeAuth();
  }, []);


  // -------------------------------------------------------------------------

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, isLoading, login, logout ,authInitialized}}>
      {children}
    </AuthContext.Provider>
  );

}


export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an <AuthProvider>. " +
      "Make sure <AuthProvider> wraps your component tree.")
  }
  return context;
};
