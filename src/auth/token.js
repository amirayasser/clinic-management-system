const TOKEN_KEY = "access_token";

export const getStoredToken = () => {
  return localStorage.getItem(TOKEN_KEY);
}

export const storeToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
}

export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
}