import React, { useEffect, useState } from "react";
import { createUser, updateUser } from "../../services/UserService";
import { getAllRoles } from "../../services/RoleService";
import { useTranslation } from "react-i18next";

function UserFormComponent({ selectedUser, onSuccess, clearSelection }) {

const { t } = useTranslation(); // ✅

const [user, setUser] = useState({
    name: "",
    mobileno: "",
    password: "",
    email: "",
    roleId: ""
});

const [roles, setRoles] = useState([]);
const [message, setMessage] = useState("");
const [errors, setErrors] = useState({});

useEffect(() => {
    loadRoles();
}, []);

useEffect(() => {
    if (selectedUser) {
        setUser({
            name: selectedUser.name,
            mobileno: selectedUser.mobile,
            password: selectedUser.password,
            email: selectedUser.email,
            roleId: selectedUser.roleId ? Number(selectedUser.roleId) : ""
        });
    }
}, [selectedUser]);

function loadRoles() {
    getAllRoles(0, 10)
        .then(res => {
            const data = res.data;
            setRoles(data.content ? data.content : data);
        })
        .catch(() => setMessage(t("user.errorLoadRoles")));
}

// ✅ VALIDATION FUNCTION
function validate() {
    let newErrors = {};

    if (!user.name.trim()) {
        newErrors.name = t("user.nameRequired");
    }

    if (!user.mobileno) {
        newErrors.mobileno = t("user.mobileRequired");
    } else if (!/^[0-9]{10}$/.test(user.mobileno)) {
        newErrors.mobileno = t("user.mobileInvalid");
    }

    if (!user.email) {
        newErrors.email = t("user.emailRequired");
    } else if (!/\S+@\S+\.\S+/.test(user.email)) {
        newErrors.email = t("user.emailInvalid");
    }

    if (!selectedUser && !user.password) {
        newErrors.password = t("user.passwordRequired");
    } else if (user.password && user.password.length < 4) {
        newErrors.password = t("user.passwordMin");
    }

    if (!user.roleId) {
        newErrors.roleId = t("user.roleRequired");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
}

function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) return;

    const payload = {
        name: user.name,
        mobileno: user.mobileno,
        email: user.email,
        role: { roleId: Number(user.roleId) }
    };

    if (user.password) {
        payload.password = user.password;
    }

    const apiCall = selectedUser
        ? updateUser(selectedUser.id, payload)
        : createUser(payload);

    apiCall
        .then(() => {
            setMessage(selectedUser ? t("user.updated") : t("user.added"));
            resetForm();
            onSuccess && onSuccess();
        })
        .catch(() => setMessage(t("user.error")));
}

function resetForm() {
    setUser({
        name: "",
        mobileno: "",
        password: "",
        email: "",
        roleId: ""
    });
    setErrors({});
    clearSelection();
    setMessage("");
}

return (
    <div className="master-form-container">

        <form className="master-form" onSubmit={handleSubmit}>

            <input
                placeholder={t("user.name")}
                value={user.name}
                onChange={(e) =>
                    setUser({ ...user, name: e.target.value })
                }
            />
            {errors.name && <span className="error">{errors.name}</span>}

            <input
                placeholder={t("user.mobile")}
                value={user.mobileno}
                onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d*$/.test(value)) {
                        setUser({ ...user, mobileno: value });
                    }
                }}
                maxLength={10}
            />
            {errors.mobileno && <span className="error">{errors.mobileno}</span>}

            <input
                type="password"
                placeholder={t("user.password")}
                value={user.password}
                onChange={(e) =>
                    setUser({ ...user, password: e.target.value })
                }
            />
            {errors.password && <span className="error">{errors.password}</span>}

            <input
                placeholder={t("user.email")}
                value={user.email}
                onChange={(e) =>
                    setUser({ ...user, email: e.target.value })
                }
            />
            {errors.email && <span className="error">{errors.email}</span>}

            <select
                value={user.roleId || ""}
                onChange={(e) =>
                    setUser({ ...user, roleId: Number(e.target.value) })
                }
            >
                <option value="">{t("user.selectRole")}</option>
                {roles.map(r => (
                    <option key={r.roleId} value={r.roleId}>
                        {r.roleName}
                    </option>
                ))}
            </select>
            {errors.roleId && <span className="error">{errors.roleId}</span>}

            <div className="form-buttons">
                <button type="submit">
                    {selectedUser ? t("user.update") : t("user.add")}
                </button>

                <button
                    type="button"
                    onClick={resetForm}
                    className="cancel-form-button"
                >
                    {t("user.cancel")}
                </button>
            </div>

        </form>

        {message && <p>{message}</p>}
    </div>
);
}

export default UserFormComponent;