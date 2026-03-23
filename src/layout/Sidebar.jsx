import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";

function Sidebar() {
  const { roleName } = useAuth();
  const { t } = useTranslation();

  return (
    <div className="sidebar">

      {/* ✅ ADMIN → full menu */}
      {roleName === "ADMIN" && (
        <>
          <NavLink to="/dashboard" end className={({ isActive }) => isActive ? "active-link" : ""}>
            {t("menu.dashboard")}
          </NavLink>

          <NavLink to="/dashboard/users" className={({ isActive }) => isActive ? "active-link" : ""}>
            {t("menu.users")}
          </NavLink>

          <NavLink to="/dashboard/departments" className={({ isActive }) => isActive ? "active-link" : ""}>
            {t("menu.departments")}
          </NavLink>

          <NavLink to="/dashboard/roles" className={({ isActive }) => isActive ? "active-link" : ""}>
            {t("menu.roles")}
          </NavLink>

          <NavLink to="/dashboard/leaves" className={({ isActive }) => isActive ? "active-link" : ""}>
            {t("menu.leaves")}
          </NavLink>
        </>
      )}

      {/* ✅ HR → limited menu */}
      {roleName === "HR" && (
        <>
          <NavLink to="/dashboard" end className={({ isActive }) => isActive ? "active-link" : ""}>
            {t("menu.dashboard")}
          </NavLink>

          <NavLink to="/dashboard/employees" className={({ isActive }) => isActive ? "active-link" : ""}>
            {t("menu.employees")}
          </NavLink>
        </>
      )}

      {/* ✅ EMPLOYEE → limited menu */}
      {roleName === "EMPLOYEE" && (
        <>
          <NavLink to="/dashboard/employee-dashboard" end className={({ isActive }) => isActive ? "active-link" : ""}>
            {t("menu.dashboard")}
          </NavLink>

          <NavLink to="/dashboard/employee-profile" end className={({ isActive }) => isActive ? "active-link" : ""}>
           {t("menu.myProfile")}
          </NavLink>

          <NavLink to="/dashboard/employee-apply-leave" end className={({ isActive }) => isActive ? "active-link" : ""}>
            {t("menu.applyLeave")}
          </NavLink>
        </>
      )}

    </div>
  );
}

export default Sidebar;