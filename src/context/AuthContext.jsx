import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [roleName, setRoleName] = useState(localStorage.getItem("roleName"));
     const [empId, setEmpId] = useState(localStorage.getItem("empId")); // ✅ add this

    return (
        <AuthContext.Provider value={{ roleName, setRoleName, empId, setEmpId }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}