import { createContext, useContext } from "react";
import { useAuth } from "../hooks/useAuth";

const authContext = createContext(null);

export const useAuthContext = () => {
    const authContext = useContext(authContext);
    if (!authContext) {
        throw new Error("useAuthContext must be used within an AuthProvider");
    }
    return authContext;
    
};

export const AuthProvider = ({ children }) => {
    const auth = useAuth();
    return (
        <authContext.Provider value={auth}>{children}</authContext.Provider>
    );
} 