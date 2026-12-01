import { Routes, Route, Navigate, Link } from 'react-router'
import LoginPage from './pages/auth/LoginPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import TeacherDashboard from './pages/teacher/TeacherDashboard'
import StudentDashboard from './pages/student/StudentDashboard'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/teacher" element={<TeacherDashboard />} />
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="*" element={
        <div className="flex min-h-screen flex-col items-center justify-center">
          <h1 className="text-5xl font-bold">404 - Page Not Found</h1>
          <p className="mt-3 text-lg text-slate-400">The page you are looking for does not exist.</p>
          <Link to="/login" className="mt-6 text-blue-500">Go back to Home</Link>
        </div>
      }
      />
    </Routes>
  )
}

export default App