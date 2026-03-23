import React, { useState, useEffect } from "react";
import { createLeaveType, updateLeaveType } from "../../services/LeaveTypeService";
import { useTranslation } from "react-i18next";

function LeaveTypeComponent({ onSuccess, selectedLeave, clearSelection }) {

    const { t } = useTranslation(); // ✅

    const [leaveType, setLeaveType] = useState({
        leaveTypeName: "",
        leaveTypeCode: "",
        description: ""
    });

    const [message, setMessage] = useState("");

    useEffect(() => {
        if (selectedLeave) {
            setLeaveType({
                leaveTypeName: selectedLeave.leaveTypeName,
                leaveTypeCode: selectedLeave.leaveTypeCode,
                description: selectedLeave.description
            });
        }
    }, [selectedLeave]);

    // Only letters and spaces for Name
    function handleNameChange(e) {
        const value = e.target.value.replace(/[^A-Za-z\s]/g, "");
        setLeaveType({ ...leaveType, leaveTypeName: value });
    }

    // Only letters and digits for Code
    function handleCodeChange(e) {
        const value = e.target.value.replace(/[^A-Za-z0-9]/g, "");
        setLeaveType({ ...leaveType, leaveTypeCode: value });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!leaveType.leaveTypeName) {
            setMessage(t("leaveType.nameRequired")); // ✅
            return;
        }

        if (!leaveType.leaveTypeCode) {
            setMessage(t("leaveType.codeRequired")); // ✅
            return;
        }

        const payload = {
            leaveTypeName: leaveType.leaveTypeName,
            leaveTypeCode: leaveType.leaveTypeCode,
            description: leaveType.description,
            status: true
        };

        const apiCall = selectedLeave
            ? updateLeaveType(selectedLeave.leaveTypeId, payload)
            : createLeaveType(payload);

        apiCall
            .then(() => {
                setMessage(
                    selectedLeave
                        ? t("leaveType.updated")
                        : t("leaveType.added")
                ); // ✅
                resetForm();
                onSuccess && onSuccess();
            })
            .catch(() => setMessage(t("leaveType.error"))); // ✅
    }

    function resetForm() {
        setLeaveType({ leaveTypeName: "", leaveTypeCode: "", description: "" });
        setMessage("");
        clearSelection();
    }

    return (
        <div className="master-form-container">
            <form className="master-form" onSubmit={handleSubmit}>

                <input
                    placeholder={t("leaveType.name")} // ✅
                    value={leaveType.leaveTypeName}
                    onChange={handleNameChange}
                    required
                />

                <input
                    placeholder={t("leaveType.code")} // ✅
                    value={leaveType.leaveTypeCode}
                    onChange={handleCodeChange}
                    required
                />

                <input
                    placeholder={t("leaveType.description")} // ✅
                    value={leaveType.description}
                    onChange={(e) =>
                        setLeaveType({ ...leaveType, description: e.target.value })
                    }
                />

                <div className="form-buttons">
                    <button type="submit">
                        {selectedLeave
                            ? t("leaveType.update")
                            : t("leaveType.add")}
                    </button>

                    <button
                        type="button"
                        onClick={resetForm}
                        className="cancel-form-button"
                    >
                        {t("leaveType.cancel")}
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

export default LeaveTypeComponent;