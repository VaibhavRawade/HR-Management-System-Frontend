import React, { useEffect, useState } from "react";
import { getEmployeeById } from "../../services/EmployeeServices";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";
import { FaPhone, FaEnvelope, FaBuilding, FaCalendarAlt, FaDollarSign } from "react-icons/fa";
import "../css/EmployeeProfile.css";

function EmployeeProfile() {
  const { empId } = useAuth();
  const { t } = useTranslation();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (empId) {
      const loadEmployee = async () => {
        try {
          const response = await getEmployeeById(empId);
          setEmployee(response.data);
        } catch (error) {
          console.error("Error fetching employee:", error);
        } finally {
          setLoading(false);
        }
      };
      loadEmployee();
    }
  }, [empId]);

  if (loading) return <div className="loading">{t("loading")}...</div>;
  if (!employee) return <div className="no-data">{t("no_employee_found")}</div>;

  return (
    <div className="employee-card">
      <div className="employee-header">
        <div className="employee-img">
          <img
            src={employee.imagePath}
            alt={employee.name}
            onError={(e) => (e.target.src = "/default-user.png")}
          />
        </div>
        <div className="employee-basic">
          <h2>{employee.name}</h2>
          <span className="role-badge">{employee.roleName}</span>
        </div>
      </div>

      <div className="employee-details">
        <div className="detail-row">
          <FaPhone className="icon" />
          <span>{employee.phoneNumber}</span>
        </div>
        <div className="detail-row">
          <FaEnvelope className="icon" />
          <span>{employee.email}</span>
        </div>
        <div className="detail-row">
          <FaBuilding className="icon" />
          <span>{employee.departmentName}</span>
        </div>
        <div className="detail-row">
          <FaCalendarAlt className="icon" />
          <span>{employee.joingDate}</span>
        </div>
        <div className="detail-row">
          <FaDollarSign className="icon" />
          <span>{employee.salary}</span>
        </div>
      </div>
    </div>
  );
}

export default EmployeeProfile; 