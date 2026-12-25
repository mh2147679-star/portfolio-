import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import AdminLayout from './components/AdminLayout';
import Login      from './pages/Login';
import Dashboard  from './pages/Dashboard';
import Messages   from './pages/Messages';
import Projects   from './pages/Projects';
import Skills     from './pages/Skills';

// Protects all admin routes — redirects to login if not authenticated
function ProtectedRoute({ children }) {
  const { admin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080810] flex items-center justify-center">
        <svg className="animate-spin w-8 h-8 text-brand-purple" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg>
      </div>
    );
  }

  if (!admin) return <Navigate to="/admin/login" replace />;
  return <AdminLayout>{children}</AdminLayout>;
}

export default function AdminApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login"    element={<Login />} />
        <Route path=""         element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
        <Route path="projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
        <Route path="skills"   element={<ProtectedRoute><Skills /></ProtectedRoute>} />
        <Route path="*"        element={<Navigate to="/admin" replace />} />
      </Routes>
    </AuthProvider>
  );
}
