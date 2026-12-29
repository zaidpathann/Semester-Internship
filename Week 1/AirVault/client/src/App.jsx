import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './shared-ui';
import {
  AboutPage,
  ContactPage,
  HomePage,
  LoginPage,
  PublicLayout,
  RegisterPage,
  ServicesPage,
} from './public-website';
import {
  UserDashboardPage,
  UserLayout,
  UserProfilePage,
} from './user-panel';
import {
  AdminDashboardPage,
  AdminLayout,
  AdminUsersPage,
} from './web-admin';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Website Workspace */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Authenticated User Panel Workspace */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <UserLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<UserDashboardPage />} />
          <Route path="profile" element={<UserProfilePage />} />
        </Route>

        {/* Admin-Only Web Admin Workspace */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboardPage />} />
          <Route path="users" element={<AdminUsersPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
