import { useTranslation } from "react-i18next";
import React, { useEffect, useState } from "react";
import {
    getAllEmployee,
    deleteEmployee,
    searchEmployee
} from "../../services/EmployeeServices";

function EmployeeListComponent({ onEdit, refresh }) {

    const { t } = useTranslation();   // ✅ added

    const [empList, setEmpList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [searchName, setSearchName] = useState("");

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const size = 5;

    useEffect(() => {
        loadEmployees(page);
    }, [page, refresh]);

    function loadEmployees(currentPage) {
        setLoading(true);

        const apiCall =
            searchName && searchName.trim() !== ""
                ? searchEmployee(searchName, currentPage, size)
                : getAllEmployee(currentPage, size);

        apiCall
            .then(res => {
                setEmpList(res.data.content);
                setTotalPages(res.data.totalPages);
                setPage(res.data.number);

                if (res.data.content.length === 0) {
                    setMessage(t("employeeList.noEmployees"));   // ✅
                }
            })
            .catch(() => setMessage(t("employeeList.loadError"))) // ✅
            .finally(() => setLoading(false));
    }

    function handleDelete(id) {
        if (!window.confirm(t("employeeList.confirmDelete"))) return; // ✅

        deleteEmployee(id)
            .then(() => {
                setMessage(t("employeeList.deleted")); // ✅
                loadEmployees(page);
            })
            .catch(() => setMessage(t("employeeList.deleteError"))); // ✅
    }

    function handleSearch() {
        setPage(0);
        loadEmployees(0);
    }

    return (
        <div className="master-table-container">

            {/* SEARCH */}
            <div className="master-search">
                <input
                    type="text"
                    placeholder={t("employeeList.searchPlaceholder")} // ✅
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
                <button onClick={handleSearch}>
                    {t("employeeList.search")} {/* ✅ */}
                </button>
            </div>

            {loading && <p>{t("employeeList.loading")}</p>} {/* ✅ */}

            {/* TABLE */}
            <table className="master-table">
                <thead>
                    <tr>
                        <th>{t("employeeList.name")}</th>
                        <th>{t("employeeList.email")}</th>
                        <th>{t("employeeList.phone")}</th>
                        <th>{t("employeeList.department")}</th>
                        <th>{t("employeeList.role")}</th>
                        <th>{t("employeeList.action")}</th>
                    </tr>
                </thead>

                <tbody>
                    {empList.length === 0 ? (
                        <tr>
                            <td colSpan="7">
                                {t("employeeList.noEmployees")} {/* ✅ */}
                            </td>
                        </tr>
                    ) : (
                        empList.map(emp => (
                            <tr key={emp.id}>
                                <td>{emp.name}</td>
                                <td>{emp.email}</td>
                                <td>{emp.phoneNumber}</td>
                                <td>{emp.departmentName}</td>
                                <td>{emp.roleName}</td>
                                <td>
                                    <button onClick={() => onEdit(emp)} className="UpdateButton">
                                        {t("employeeList.edit")} {/* ✅ */}
                                    </button>
                                    <button onClick={() => handleDelete(emp.id)} className="DeleteButton">
                                        {t("employeeList.delete")} {/* ✅ */}
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            {/* PAGINATION */}
            <div className="master-pagination">

                <button
                    disabled={page === 0}
                    onClick={() => setPage(page - 1)}
                >
                    {t("employeeList.prev")} {/* ✅ */}
                </button>

                <span>
                    {t("employeeList.page")} {page + 1} {t("employeeList.of")} {totalPages}
                </span>

                <button
                    disabled={page + 1 === totalPages}
                    onClick={() => setPage(page + 1)}
                >
                    {t("employeeList.next")} {/* ✅ */}
                </button>

            </div>

            {message && <p>{message}</p>}
        </div>
    );
}

export default EmployeeListComponent;