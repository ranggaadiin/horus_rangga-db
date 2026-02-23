import { Routes, Route, Navigate } from 'react-router-dom'
import Login          from './views/Login'
import Register       from './views/Register'
import Dashboard      from './views/Dashboard'
import UpdateUser     from './views/UpdateUser'
import ProtectedRoute from './router/Protectedroute'

function App() {
  return (
    <Routes>
      {/* Redirect root ke login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Public — bisa diakses tanpa login */}
      <Route path="/login"    element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected — harus login dulu */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/update/:id"
        element={
          <ProtectedRoute>
            <UpdateUser />
          </ProtectedRoute>
        }
      />

      {/* Catch all — URL tidak dikenal */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App