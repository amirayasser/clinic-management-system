import GuestOnly from '@/auth/GuestOnly';
import RequireAuth from '@/auth/RequireAuth';
import RequireRole from '@/auth/RequireRole';
import AllData from '@/components/layout/AllData';
import PublicLayout from '@/components/layout/PublicLayout';
import DashboardLayout from '@/DashboardLayout';
import AdminDashboard from '@/pages/AdminDashboard';
import AppointmentsPage from '@/pages/AppointmentsPage';
import CustomerDashboard from '@/pages/CustomerDashboard';
import DoctorProfile from '@/pages/DoctorProfile';
import DoctorsPage from '@/pages/DoctorsPage';
import LandingPage from '@/pages/LandingPage';
import Login from '@/pages/Login';
import NotFound from '@/pages/NotFound';
import PatientsPage from '@/pages/PatientsPage';
import Unauthorized from '@/pages/Unauthorized';
import { Navigate, Route, Routes } from 'react-router-dom';
import DoctorsPortal from '@/pages/portal/DoctorsPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="/doctors" element={<DoctorsPortal />} />
        <Route path="/doctors/:id" element={<DoctorProfile />} />
      </Route>
      {/* Routes accessible only to guests */}
      <Route element={<GuestOnly />}>
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Routes accessible only to authenticated users */}
      {/* protected routes */}
      <Route
        element={
          <RequireAuth />
        }
      >

        {/* role-based routes */}
        <Route element={<DashboardLayout />} >
          
          {/* Admin routes */}
          <Route
            path="/admin"
            element={<RequireRole allowedRoles={['admin']}><AdminDashboard /></RequireRole>} />

          <Route element={<RequireRole allowedRoles={['admin']} />}>
            <Route element={<AllData />}>
              <Route path="/admin/patients" element={<PatientsPage />} />
              <Route path="/admin/doctors" element={<DoctorsPage />} />
              <Route path="/admin/appointments" element={<AppointmentsPage />} />
            </Route>
            <Route path="/admin/doctors/profile/:id" element={<DoctorProfile />} />
          </Route>
        </Route>
      </Route>


      <Route path="/404" element={<NotFound />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  )
}

export default AppRoutes