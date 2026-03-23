import React, { useState, useEffect } from "react";
import { createDepartment, updateDepartment } from "../../services/DepartmentService";
import { useTranslation } from "react-i18next";

function DepartmentFormComponent({ selectedDept, onSuccess, clearSelection }) {

    const { t } = useTranslation(); // ✅

    const [department, setDepartment] = useState({
        departmentName: "",
        departmentCode: "",
        status: true
    });

    const [message, setMessage] = useState("");
    const [isError, setIsError] = useState(false); // ✅ better than includes()

    useEffect(() => {
        if (selectedDept) {
            setDepartment({
                departmentName: selectedDept.departmentName,
                departmentCode: selectedDept.departmentCode,
                status: selectedDept.status
            });
        }
    }, [selectedDept]);

    function handleNameChange(e) {
        const value = e.target.value.replace(/[^A-Za-z\s]/g, "");
        setDepartment({ ...department, departmentName: value });
    }

    function handleCodeChange(e) {
        const value = e.target.value.replace(/[^A-Za-z0-9]/g, "");
        setDepartment({ ...department, departmentCode: value });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!department.departmentName) {
            setMessage(t("department.nameRequired"));
            setIsError(true);
            return;
        }

        if (!department.departmentCode) {
            setMessage(t("department.codeRequired"));
            setIsError(true);
            return;
        }

        const payload = {
            departmentName: department.departmentName,
            departmentCode: department.departmentCode,
            status: true
        };

        const apiCall = selectedDept
            ? updateDepartment(selectedDept.departmentId, payload)
            : createDepartment(payload);

        apiCall
            .then(() => {
                setMessage(
                    selectedDept
                        ? t("department.updated")
                        : t("department.added")
                );
                setIsError(false);
                resetForm();
                onSuccess && onSuccess();
            })
            .catch(() => {
                setMessage(t("department.error"));
                setIsError(true);
            });
    }

    function resetForm() {
        setDepartment({ departmentName: "", departmentCode: "" });
        clearSelection();
        setMessage("");
        setIsError(false);
    }

    return (
        <div className="master-form-container">
            <form className="master-form" onSubmit={handleSubmit}>

                <input
                    placeholder={t("department.name")}
                    value={department.departmentName}
                    onChange={handleNameChange}
                    required
                />

                <input
                    placeholder={t("department.code")}
                    value={department.departmentCode}
                    onChange={handleCodeChange}
                    required
                />

                <div className="form-buttons">
                    <button type="submit">
                        {selectedDept
                            ? t("department.update")
                            : t("department.add")}
                    </button>

                    <button
                        type="button"
                        onClick={resetForm}
                        className="cancel-form-button"
                    >
                        {t("department.cancel")}
                    </button>
                </div>
            </form>

            {message && (
                <p style={{ color: isError ? "red" : "green" }}>
                    {message}
                </p>
            )}
        </div>
    );
}

export default DepartmentFormComponent;