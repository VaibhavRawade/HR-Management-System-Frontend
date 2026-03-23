import React, { useEffect, useState } from "react";
import { createEmployee, updateEmployee } from "../../services/EmployeeServices";
import { getAllDepartments } from "../../services/DepartmentService";
import { getAllRoles } from "../../services/RoleService";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";
import { uploadEmployeeImage } from "../../services/EmployeeServices";

function EmployeeFormComponent({ selectedEmp, onSuccess, clearSelection }) {

    const { roleName } = useAuth();
    const { t } = useTranslation(); // ✅ i18n

    const [imageFile, setImageFile] = useState(null);

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        phoneNumber: "",
        salary: "",
        joingDate: "",
        departmentId: "",
        roleId: "",
        password:""
    });

    const [departments, setDepartments] = useState([]);
    const [roles, setRoles] = useState([]);
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState("");

    useEffect(() => {
        loadDepartments();
        loadRoles();
    }, []);

    useEffect(() => {
        if (selectedEmp) {
            setEmployee(prev => ({
                ...prev,
                name: selectedEmp.name || "",
                email: selectedEmp.email || "",
                phoneNumber: selectedEmp.phoneNumber || "",
                salary: selectedEmp.salary || "",
                joingDate: selectedEmp.joingDate || "",
                roleId: selectedEmp.roleId || "",
                departmentId: selectedEmp.deptId || "",
                password: selectedEmp.password || "",
            }));
        }
    }, [selectedEmp]);

    function loadDepartments() {
        getAllDepartments(0, 10).then(res => {
            setDepartments(res.data.content);
        });
    }

    function loadRoles() {
        getAllRoles(0, 100).then(res => {
            setRoles(res.data.content);
        });
    }

    // ✅ VALIDATION
    function validate() {
        let err = {};

        if (!employee.name) {
            err.name = t("employeeForm.nameRequired");
        } else if (!/^[A-Za-z\s]+$/.test(employee.name)) {
            err.name = t("employeeForm.onlyLetters");
        }

        if (!employee.email) {
            err.email = t("employeeForm.emailRequired");
        } else if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(employee.email)) {
            err.email = t("employeeForm.invalidEmail");
        }

        if (!employee.phoneNumber) {
            err.phoneNumber = t("employeeForm.phoneRequired");
        } else if (!/^[0-9]{10}$/.test(employee.phoneNumber)) {
            err.phoneNumber = t("employeeForm.invalidPhone");
        }

        if (!employee.salary) {
            err.salary = t("employeeForm.salaryRequired");
        } else if (!/^\d+(\.\d{1,2})?$/.test(employee.salary)) {
            err.salary = t("employeeForm.invalidSalary");
        }

        if (!employee.joingDate) err.joingDate = t("employeeForm.dateRequired");
        if (!employee.departmentId) err.departmentId = t("employeeForm.selectDept");
        if (!employee.roleId) err.roleId = t("employeeForm.selectRole");

        if (!selectedEmp && !imageFile) {
            err.image = t("employeeForm.imageRequired");
        }

        setErrors(err);
        return Object.keys(err).length === 0;
    }

 function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
        name: employee.name,
        email: employee.email,
        phoneNumber: employee.phoneNumber,
        salary: Number(employee.salary),
        joingDate: employee.joingDate,
        password: employee.password,
        department: {
            departmentId: Number(employee.departmentId)
        },
        role: {
            roleId: Number(employee.roleId)
        }
    };

    const apiCall = selectedEmp
        ? updateEmployee(selectedEmp.id, payload)
        : createEmployee(payload);

    apiCall
        .then((res) => {

            // ✅ ONLY FOR CREATE
            if (!selectedEmp && imageFile) {
                const empId = res.data.id; // get new employee id
                return uploadEmployeeImage(empId, imageFile);   //if first time user create thenn call api
            }
        })
        .then(() => {
            setMessage(
                selectedEmp
                    ? t("employeeForm.updated")
                    : t("employeeForm.added")
            );

            onSuccess();
            resetForm();
        })
        .catch(() => {
            setMessage(t("employeeForm.error"));
        });
}

    function resetForm() {
        setEmployee({
            name: "",
            email: "",
            phoneNumber: "",
            salary: "",
            joingDate: "",
            departmentId: "",
            password:"",
            roleId: ""
        });
        setErrors({});
        setMessage("");
        clearSelection();
         setImageFile(null); // ✅ add this
    }

    return (
        <div className="master-form-container">
            <form className="master-form" onSubmit={handleSubmit}>

                {/* NAME */}
                <input
                    placeholder={t("employeeForm.name")}
                    value={employee.name}
                    onChange={e => {
                        const value = e.target.value;
                        if (/^[A-Za-z\s]*$/.test(value)) {
                            setEmployee({ ...employee, name: value });
                        }
                    }}
                />
                <span className="error">{errors.name}</span>

                {/* EMAIL */}
                <input
                    placeholder={t("employeeForm.email")}
                    value={employee.email}
                    onChange={e => setEmployee({ ...employee, email: e.target.value })}
                />
                <span className="error">{errors.email}</span>

                {/* PHONE */}
                <input
                    placeholder={t("employeeForm.phone")}
                    value={employee.phoneNumber}
                    maxLength={10}
                    onChange={e => {
                        const value = e.target.value;
                        if (/^[0-9]*$/.test(value)) {
                            setEmployee({ ...employee, phoneNumber: value });
                        }
                    }}
                />
                <span className="error">{errors.phoneNumber}</span>

                {/* PASSWORD */}
                <input
                    type="password"
                    placeholder={t("employeeForm.password")}
                    value={employee.password}
                    onChange={e => setEmployee({ ...employee, password: e.target.value })}
                />
                <span className="error">{errors.password}</span>

                {/* SALARY */}
                <input
                    placeholder={t("employeeForm.salary")}
                    value={employee.salary}
                    onChange={e => {
                        const value = e.target.value;
                        if (/^\d*\.?\d*$/.test(value)) {
                            setEmployee({ ...employee, salary: value });
                        }
                    }}
                />
                <span className="error">{errors.salary}</span>

                {/* DATE */}
                <input
                    type="date"
                    placeholder={t("employeeForm.date")}
                    value={employee.joingDate}
                    onChange={e => setEmployee({ ...employee, joingDate: e.target.value })}
                />
                <span className="error">{errors.joingDate}</span>

                {/* DEPARTMENT */}
                <select
                    value={employee.departmentId}
                    onChange={e => setEmployee({ ...employee, departmentId: Number(e.target.value) })}
                >
                    <option value="">{t("employeeForm.selectDept")}</option>
                    {departments.map(d => (
                        <option key={d.departmentId} value={d.departmentId}>
                            {d.departmentName}
                        </option>
                    ))}
                </select>
                <span className="error">{errors.departmentId}</span>

                {/* ROLE */}
                {roleName !== "ADMIN" && (
                    <select
                        value={employee.roleId}
                        onChange={e => setEmployee({ ...employee, roleId: Number(e.target.value) })}
                    >
                        <option value="">{t("employeeForm.selectRole")}</option>
                        {roles.map(r =>
                            r.roleName !== "ADMIN" && (
                                <option key={r.roleId} value={r.roleId}>
                                    {r.roleName}
                                </option>
                            )
                        )}
                    </select>
                )}
                <span className="error">{errors.roleId}</span>

                {/* IMAGE UPLOAD */}
                     {!selectedEmp && (
                     <>
                         <input
                         type="file"
                         accept="image/*"
                         onChange={e => setImageFile(e.target.files[0])}
                         />
                         <span className="error">{errors.image}</span>
                    </>
                )}


                <div className="form-buttons">
                    <button type="submit">
                        {selectedEmp
                            ? t("employeeForm.update")
                            : t("employeeForm.add")}
                    </button>

                    <button
                        type="button"
                        onClick={resetForm}
                        className="cancel-form-button"
                    >
                        {t("employeeForm.cancel")}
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

export default EmployeeFormComponent;