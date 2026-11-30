import apiClient from "@/api/apiClient";

// separate file for auth-related API calls from context, to keep things organized and modular

export const loginRequest = async(credentials) => {

  const response = await apiClient.post('/auth/login', credentials);

  return response.data;
};


export const getCurrentUser = async ()=>{
  const response = await apiClient.get('/auth/me');

  return response.data;
}