import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

// Landing Pages
import LandingPage from './pages/landing/LandingPage';
import HyperLocalPage from './pages/landing/HyperLocalPage';
import DiagnosticTest from './pages/landing/DiagnosticTest';

// Auth
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Admin
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import LeadsPage from './pages/admin/LeadsPage';
import StudentsPage from './pages/admin/StudentsPage';
import BatchesPage from './pages/admin/BatchesPage';
import TestsPage from './pages/admin/TestsPage';
import AttendancePage from './pages/admin/AttendancePage';
import CounselingPage from './pages/admin/CounselingPage';
import TeachersPage from './pages/admin/TeachersPage';

// Student
import StudentLayout from './pages/student/StudentLayout';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentTests from './pages/student/StudentTests';
import StudentResults from './pages/student/StudentResults';
import StudentAttendance from './pages/student/StudentAttendance';
import StudentReferral from './pages/student/StudentReferral';
import TakeTest from './pages/student/TakeTest';

// Parent
import ParentLayout from './pages/parent/ParentLayout';
import ParentDashboard from './pages/parent/ParentDashboard';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, role, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-dark-900 flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(role)) return <Navigate to="/" replace />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" toastOptions={{
          style: { background: '#1a1a27', color: '#f1f5f9', border: '1px solid rgba(249,115,22,0.2)' },
          success: { iconTheme: { primary: '#f97316', secondary: '#fff' } }
        }} />
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/l/:slug" element={<HyperLocalPage />} />
          <Route path="/diagnostic" element={<DiagnosticTest />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin','teacher','counselor']}><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="leads" element={<LeadsPage />} />
            <Route path="students" element={<StudentsPage />} />
            <Route path="batches" element={<BatchesPage />} />
            <Route path="tests" element={<TestsPage />} />
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="counseling" element={<CounselingPage />} />
            <Route path="teachers" element={<TeachersPage />} />
          </Route>

          {/* Student */}
          <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><StudentLayout /></ProtectedRoute>}>
            <Route index element={<StudentDashboard />} />
            <Route path="tests" element={<StudentTests />} />
            <Route path="tests/:testId" element={<TakeTest />} />
            <Route path="results" element={<StudentResults />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="referral" element={<StudentReferral />} />
          </Route>

          {/* Parent */}
          <Route path="/parent" element={<ProtectedRoute allowedRoles={['parent']}><ParentLayout /></ProtectedRoute>}>
            <Route index element={<ParentDashboard />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
