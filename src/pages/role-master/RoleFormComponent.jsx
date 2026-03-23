import React, { useEffect, useState } from "react";
import { createRole, updateRole } from "../../services/RoleService";
import { useTranslation } from "react-i18next";

function RoleFormComponent({ selectedRole, onSuccess, clearSelection }) {

    const { t } = useTranslation(); // ✅

    const [role, setRole] = useState({
        roleName: "",
        roleCode: ""
    });

    const [message, setMessage] = useState("");
    const [isError, setIsError] = useState(false); // ✅ better handling

    useEffect(() => {
        if (selectedRole) {
            setRole({
                roleName: selectedRole.roleName,
                roleCode: selectedRole.roleCode
            });
        }
    }, [selectedRole]);

    function handleNameChange(e) {
        const value = e.target.value.replace(/[^A-Za-z\s]/g, "");
        setRole({ ...role, roleName: value });
    }

    function handleCodeChange(e) {
        const value = e.target.value.replace(/[^A-Za-z0-9]/g, "");
        setRole({ ...role, roleCode: value });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!role.roleName) {
            setMessage(t("roles.nameRequired"));
            setIsError(true);
            return;
        }

        if (!role.roleCode) {
            setMessage(t("roles.codeRequired"));
            setIsError(true);
            return;
        }

        const payload = {
            roleName: role.roleName,
            roleCode: role.roleCode,
            status: true
        };

        const apiCall = selectedRole
            ? updateRole(selectedRole.roleId, payload)
            : createRole(payload);

        apiCall
            .then(() => {
                setMessage(
                    selectedRole
                        ? t("roles.updated")
                        : t("roles.added")
                );
                setIsError(false);
                resetForm();
                onSuccess && onSuccess();
            })
            .catch(() => {
                setMessage(t("roles.error"));
                setIsError(true);
            });
    }

    function resetForm() {
        setRole({ roleName: "", roleCode: "" });
        clearSelection();
        setMessage("");
        setIsError(false);
    }

    return (
        <div className="master-form-container">
            <form className="master-form" onSubmit={handleSubmit}>

                <input
                    placeholder={t("roles.name")}
                    value={role.roleName}
                    onChange={handleNameChange}
                    required
                />

                <input
                    placeholder={t("roles.code")}
                    value={role.roleCode}
                    onChange={handleCodeChange}
                    required
                />

                <div className="form-buttons">
                    <button type="submit">
                        {selectedRole
                            ? t("roles.update")
                            : t("roles.add")}
                    </button>

                    <button
                        type="button"
                        onClick={resetForm}
                        className="cancel-form-button"
                    >
                        {t("roles.cancel")}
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

export default RoleFormComponent;