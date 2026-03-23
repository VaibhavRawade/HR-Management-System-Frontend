import { Routes, Route, Navigate } from "react-router-dom";

import PrivateRoute from "./PrivateRoute";
import MainLayout from "../layout/MainLayout";

// Login
import UserLoginForm from "../pages/auth-master/UserLoginForm";

// Modules
import UserPage from "../pages/auth-master/UserPage";
import DepartmentPage from "../pages/department-master/DepartmentPage";
import EmployeePage from "../pages/employee-master/EmployeePage";
import RolePage from "../pages/role-master/RolePage";
import LeavePage from "../pages/leave-master/LeavePage";
import Dashboard from "../pages/dashboard-master/Dashboard";
import EmployeeDashboardOnId from "../pages/employee-dashboad-master/EmployeeDashboardOnId";
import EmployeeApplyLeave from "../pages/employee-dashboad-master/EmployeeApplyLeave";
import EmployeeProfile from "../pages/employee-dashboad-master/EmployeeProfile";

function RoutesData() {
    return (
        <Routes>

    {/* LOGIN */}
    <Route path="/login" element={<UserLoginForm />} />

    {/* DASHBOARD */}
    <Route
        path="/dashboard"
        element={
            <PrivateRoute>
                <MainLayout />
            </PrivateRoute>
        }
    >
        {/* ✅ DEFAULT = Dashboard */}
        <Route index element={<Dashboard />} />

        {/* MODULES */}
        <Route path="users" element={<UserPage />} />
        <Route path="departments" element={<DepartmentPage />} />
        <Route path="employees" element={<EmployeePage />} />
        <Route path="roles" element={<RolePage />} />
        <Route path="leaves" element={<LeavePage />} />
        <Route path="employee-dashboard" element={<EmployeeDashboardOnId />} />
        <Route path="employee-apply-leave" element={<EmployeeApplyLeave />} />

         <Route path="employee-profile" element={<EmployeeProfile />} />
    </Route>

    {/* FALLBACK */}
    <Route path="*" element={<Navigate to="/login" />} />

</Routes>
    );
}

export default RoutesData;