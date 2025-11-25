import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext.jsx"
/* ProtectedRoute component to guard routes that require authentication */
export const ProtectedRoute = ({ children, requireAdmin = false }) => {

    const { user,loading,userRole } = useAuthContext();
    
    if (loading) {
        return <div>Loading...</div>; // or a spinner
    }
    if (!user) {
        return <Navigate to="/login" />;
    }
    if (requireAdmin && userRole !== "admin") {
        return <Navigate to="/dashboard" />;
    }
    return children;
}