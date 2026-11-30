import { getStoredToken, removeToken } from "@/auth/token";
import axios from "axios";

// instead of write axios.get everywhere, we can just use a single instance of it with a predefined base URL
const apiClient = axios.create({
  baseURL: "https://dummyjson.com",
})

// Axios interceptors:

/*
|--------------------------------------------------------------------------
| Request Interceptor
|--------------------------------------------------------------------------
*/

// send token with every request if it exists
apiClient.interceptors.request.use((config)=>{
  const token = getStoredToken();

  if(token){
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;

})


/*
|--------------------------------------------------------------------------
| Response Interceptor
|--------------------------------------------------------------------------
*/

apiClient.interceptors.response.use(

    // Success response

  (response) => {
    return response;
  },

    // Failed response
  (error) => {

    const status =
      error.response?.status;

      // Unauthorized
    if (status === 401) {

      console.log(
        "Unauthorized - logging out"
      );

        // remove invalid token
      removeToken();

      // redirect login
     window.location.href =
        "/login";
    }

    return Promise.reject(error);
  }
);





export default apiClient;