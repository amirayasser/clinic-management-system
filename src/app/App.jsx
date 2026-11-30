import { useAuth } from "@/auth/AuthContext";
import FullPageLoader from "@/components/general/FullPageLoader";
import DashboardLayout from "@/DashboardLayout";
import AppRoutes from "@/routes/Routes";
import { Toaster } from "react-hot-toast";

function App() {
const { authInitialized } =
    useAuth();

     if (!authInitialized) {
    return <FullPageLoader />;
  }

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#FFFFFF",
            color: "#243247",
            border: "1px solid #E5EAF2",
            borderRadius: "10px",
            boxShadow: "0 10px 30px -12px rgba(36, 92, 168, 0.25)",
            fontSize: "14px",
          },
          success: {
            iconTheme: { primary: "#1B9C85", secondary: "#FFFFFF" },
          },
          error: {
            iconTheme: { primary: "#E05A47", secondary: "#FFFFFF" },
          },
        }}
      />
      {/* <DashboardLayout> */}
       <AppRoutes/>
      {/* </DashboardLayout> */}
    </>
  );
}

export default App;
