import React, { useEffect, useState } from "react";
import { getAllEmployee, getAdminDashboardSummary } from "../../services/EmployeeServices";
import "../css/Dashboard.css";
import EmployeeLeaveList from "./EmployeeLeaveList";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";

function Dashboard() {

    const [summary, setSummary] = useState({});
    const [employees, setEmployees] = useState([]);
    const { roleName } = useAuth();
    const { t } = useTranslation();

    useEffect(() => {
        loadSummary();
        loadEmployees();
    }, []);

    function loadSummary() {
        getAdminDashboardSummary()
            .then(res => setSummary(res.data))
            .catch(err => console.log("Error loading summary", err));
    }

    function loadEmployees() {
        getAllEmployee(0, 5)
            .then(res => setEmployees(res.data.content))
            .catch(() => console.log("Error loading employees"));
    }

    return (
        <div>

            {/* ✅ Welcome with translated role */}
            <h2>
                {t("welcome", { roleName: roleName ? t(`role.${roleName}`) : "" })}
            </h2>

            {/* 🔥 CARDS */}
            <div className="dashboard-cards">

                <div className="card blue">
                    <div className="card-icon">👨‍💼</div>
                    <h3>{t("dashboard.totalEmployees")}</h3>
                    <p>{summary.totalEmployees || 0}</p>
                </div>

                <div className="card orange">
                    <div className="card-icon">📄</div>
                    <h3>{t("dashboard.totalDepartments")}</h3>
                    <p>{summary.totalDepartments || 0}</p>
                </div>

                <div className="card green">
                    <div className="card-icon">🧑‍💻</div>
                    <h3>{t("dashboard.totalHRUsers")}</h3>
                    <p>{summary.totalHRs || 0}</p>
                </div>

                {/* ✅ Hide for HR */}
                {roleName !== "HR" && (
                    <div className="card purple">
                        <div className="card-icon">🏢</div>
                        <h3>{t("dashboard.pendingLeaves")}</h3>
                        <p>{summary.pendingLeaves || 0}</p>
                    </div>
                )}
            </div>

            {/* 🔥 TABLE */}
            <div className="dashboard-table">
                <h3>{t("dashboard.recentLeaves")}</h3>
                <EmployeeLeaveList />
            </div>

        </div>
    );
}

export default Dashboard;