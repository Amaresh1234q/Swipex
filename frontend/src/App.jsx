import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout/Layout.jsx';
import Login from './pages/Auth/Login.jsx';
import Register from './pages/Auth/Register.jsx';
import SwipePage from './pages/Swipe/SwipePage.jsx';
import JobsPage from './pages/Jobs/JobsPage.jsx';
import ResumePage from './pages/Resume/ResumePage.jsx';
import RecommendationsPage from './pages/Recommendations/RecommendationsPage.jsx';
import ApplicationsPage from './pages/Applications/ApplicationsPage.jsx';
import DashboardPage from './pages/Dashboard/DashboardPage.jsx';
import NotificationsPage from './pages/Notifications/NotificationsPage.jsx';
import ProfilePage from './pages/Profile/ProfilePage.jsx';
import RecruiterPage from './pages/Recruiter/RecruiterPage.jsx';
import AdminPage from './pages/Admin/AdminPage.jsx';

function roleHome(role) {
  if (role === 'admin') return '/admin';
  if (role === 'recruiter') return '/recruiter';
  return '/discover';
}

function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, user } = useSelector(s => s.auth);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to={roleHome(user?.role)} replace />;
  }
  return children;
}

export default function App() {
  const { isAuthenticated, user } = useSelector(s => s.auth);
  const homePath = roleHome(user?.role);

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(13,15,46,0.95)',
            color: '#f1f5f9',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(20px)',
            fontFamily: 'Inter, sans-serif',
          },
          success: {
            iconTheme: { primary: '#10b981', secondary: '#f1f5f9' },
          },
          error: {
            iconTheme: { primary: '#f43f5e', secondary: '#f1f5f9' },
          },
        }}
      />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to={homePath} replace />} />
          <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to={homePath} replace />} />

          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to={homePath} replace />} />
            <Route path="discover" element={<SwipePage />} />
            <Route path="jobs" element={<JobsPage />} />
            <Route path="recommendations" element={<RecommendationsPage />} />
            <Route path="resume" element={<ResumePage />} />
            <Route path="applications" element={<ApplicationsPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="recruiter" element={
              <ProtectedRoute allowedRoles={['recruiter', 'admin']}>
                <RecruiterPage />
              </ProtectedRoute>
            } />
            <Route path="admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminPage />
              </ProtectedRoute>
            } />
          </Route>

          <Route path="*" element={<Navigate to={isAuthenticated ? homePath : "/login"} replace />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}
