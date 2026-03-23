import React, { useEffect, useState } from "react";
import "../css/Dashboard.css";
import { getEmployeeDashboard } from "../../services/EmployeeServices";
import EmployeeLeaveListOnId from "./EmployeeLeaveListOnId";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";

function EmployeeDashboardOnId() {

    const [employeeInfo, setEmployeeInfo] = useState({});
    const { roleName, empId } = useAuth();
    const { t } = useTranslation();

    const employeeId = Number(empId);

    useEffect(() => {
        if (employeeId) {
            loadEmployeeDashboard();
        }
    }, [employeeId]);

    function loadEmployeeDashboard() {
        getEmployeeDashboard(employeeId)
            .then(res => {
                setEmployeeInfo(res.data.data);
            })
            .catch(err => {
                console.log("Error loading employee dashboard", err);
            });
    }

    return (
        <div>

            {/* ✅ Welcome with translated role */}
            <h2>
                {t("welcome", { roleName: roleName ? t(`role.${roleName}`) : "" })}
            </h2>

            {/* EMPLOYEE INFO */}
            <div className="dashboard-cards">

                <div className="card blue">
                    <div className="card-icon">🏢</div>
                    <h3>{t("employee.department")}</h3>
                    <p>{employeeInfo.departmentName || "-"}</p>
                </div>

                <div className="card orange">
                    <div className="card-icon">📅</div>
                    <h3>{t("employee.joiningDate")}</h3>
                    <p>{employeeInfo.joiningDate || "-"}</p>
                </div>

                <div className="card green">
                    <div className="card-icon">📊</div>
                    <h3>{t("employee.totalLeaves")}</h3>
                    <p>{employeeInfo.totalLeaves || 0}</p>
                </div>

            </div>

            {/* LEAVE TABLE */}
            <div className="dashboard-table">
                <h3>{t("dashboard.recentLeaves")}</h3>
                <EmployeeLeaveListOnId />
            </div>

        </div>
    );
}

export default EmployeeDashboardOnId;