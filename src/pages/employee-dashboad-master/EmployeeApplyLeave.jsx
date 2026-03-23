import React, { useState, useEffect } from "react";
import "../css/EmployeeForm.css";
import { applyLeave } from "../../services/EmployeeServices";
import { getAllLeaveTypes } from "../../services/LeaveTypeService";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";

function EmployeeApplyLeave({ onSuccess }) {
  const { empId } = useAuth();
  const { t } = useTranslation();

  const [leave, setLeave] = useState({
    leaveTypeId: "",
    employeeId: empId,
    fromDate: "",
    toDate: "",
    reason: "",
    status: "Pending",
  });

  const [leaveTypes, setLeaveTypes] = useState([]);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    getAllLeaveTypes()
      .then((res) => setLeaveTypes(res.data.content || res.data))
      .catch((err) => console.log("Error fetching leave types", err));
  }, []);

  const handleChange = (e) => {
    setLeave({ ...leave, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!leave.leaveTypeId) newErrors.leaveTypeId = t("leave.errors.leaveTypeRequired");
    if (!leave.fromDate) newErrors.fromDate = t("leave.errors.fromDateRequired");
    if (!leave.toDate) newErrors.toDate = t("leave.errors.toDateRequired");
    if (!leave.reason) newErrors.reason = t("leave.errors.reasonRequired");

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...leave,
      employeeId: empId,
      appliedDate: new Date().toISOString(),
      updatedDate: new Date().toISOString(),
    };

    applyLeave(payload)
      .then((res) => {
        setMessage(res.data.message || t("leave.success"));
        setLeave({
          leaveTypeId: "",
          employeeId: empId,
          fromDate: "",
          toDate: "",
          reason: "",
          status: "PENDING",
        });
        onSuccess && onSuccess();
      })
      .catch(() => setMessage(t("leave.error")));
  };

  return (
    <div className="master-form-container-employee">
      <h1 style={{ textAlign: "center" }}>
            {t("leave.applyLeave")}
      </h1>

      <form className="master-form" onSubmit={handleSubmit}>

        {/* Leave Type */}
        <label>{t("leave.leaveType")}</label>
        <select
          name="leaveTypeId"
          value={leave.leaveTypeId}
          onChange={handleChange}
        >
          <option value="">{t("leave.selectLeaveType")}</option>
          {leaveTypes.map((type) => (
            <option key={type.leaveTypeId} value={type.leaveTypeId}>
              {type.leaveTypeName}
            </option>
          ))}
        </select>
        {errors.leaveTypeId && <p className="error">{errors.leaveTypeId}</p>}

        {/* From Date */}
        <label>{t("leave.fromDate")}</label>
        <input
          type="date"
          name="fromDate"
          value={leave.fromDate}
          onChange={handleChange}
        />
        {errors.fromDate && <p className="error">{errors.fromDate}</p>}

        {/* To Date */}
        <label>{t("leave.toDate")}</label>
        <input
          type="date"
          name="toDate"
          value={leave.toDate}
          onChange={handleChange}
        />
        {errors.toDate && <p className="error">{errors.toDate}</p>}

        {/* Reason */}
        <label>{t("leave.reason")}</label>
        <textarea
          placeholder={t("leave.reasonPlaceholder")}
          name="reason"
          value={leave.reason}
          onChange={handleChange}
        />
        {errors.reason && <p className="error">{errors.reason}</p>}

        <div className="form-buttons">
          <button type="submit">{t("leave.applyButton")}</button>

          <button
            type="button"
            className="cancel-form-button"
            onClick={() =>
              setLeave({
                leaveTypeId: "",
                employeeId: empId,
                fromDate: "",
                toDate: "",
                reason: "",
                status: "PENDING",
              })
            }
          >
            {t("leave.cancel")}
          </button>
        </div>
      </form>

      {message && (
        <p style={{ color: message.includes("Error") ? "red" : "green" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default EmployeeApplyLeave;