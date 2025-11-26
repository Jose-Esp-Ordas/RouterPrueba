import { AuthProvider } from "./context/AuthContext"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { Login } from "./components/Login"
import { Dashboard } from "./pages/Dashboard"
import { ProtectedRoute } from "./components/ProtectedRoute"
import {AdminPanel} from "./pages/AdminPanel"
import {InfoEsclavos} from "./pages/InfoEsclavos"
import {Register} from "./components/Register"

function App() {
  return (
    <>
      <AuthProvider>
        <Router>
          <Routes>

            {/* Public Route */}
            <Route path="/login" element={<Login />} />
            <Route path="/Register" element={<Register />} />
            
            {/* Protected Dashboard Route */}
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            
            {/* Protected Admin Route */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <AdminPanel />
                </ProtectedRoute>
              } 
            />

            <Route
              path="/admin/infoEsclavos"
              element={
                <ProtectedRoute requireAdmin={true}>
                  <InfoEsclavos />
                </ProtectedRoute>
              }
            />
            
            {/* Redirect unknown routes to login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </>
  )
}

export default App
