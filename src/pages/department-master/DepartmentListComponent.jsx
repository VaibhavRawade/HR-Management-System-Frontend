import React, { useEffect, useState } from "react";
import {
    getAllDepartments,
    deleteDepartment,
    searchDepartments
} from "../../services/DepartmentService";
import { useTranslation } from "react-i18next";

function DepartmentListComponent({ onEdit, refresh }) {

    const { t } = useTranslation(); // ✅

    const [deptList, setDeptList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [searchName, setSearchName] = useState("");

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const size = 5;

    useEffect(() => {
        loadDepartments(page);
    }, [page, refresh]);

    function loadDepartments(currentPage) {
        setLoading(true);

        const apiCall =
            searchName && searchName.trim() !== ""
                ? searchDepartments(searchName, currentPage, size)
                : getAllDepartments(currentPage, size);

        apiCall
            .then(res => {
                setDeptList(res.data.content);
                setTotalPages(res.data.totalPages);
                setPage(res.data.number);

                if (res.data.content.length === 0) {
                    setMessage(t("departmentList.noData"));
                }
            })
            .catch(() => setMessage(t("departmentList.loadError")))
            .finally(() => setLoading(false));
    }

    function handleDelete(id) {
        if (!window.confirm(t("departmentList.deleteConfirm"))) return;

        deleteDepartment(id)
            .then(() => {
                setMessage(t("departmentList.deleted"));
                loadDepartments(page);
            })
            .catch(() => setMessage(t("departmentList.deleteError")));
    }

    function handleSearch() {
        setPage(0);
        loadDepartments(0);
    }

    return (
        <div className="master-table-container">

            {/* SEARCH */}
            <div className="master-search">
                <input
                    type="text"
                    placeholder={t("departmentList.searchPlaceholder")}
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
                <button onClick={handleSearch}>
                    {t("departmentList.search")}
                </button>
            </div>

            {loading && <p>{t("departmentList.loading")}</p>}

            {/* TABLE */}
            <table className="master-table">
                <thead>
                    <tr>
                        <th>{t("departmentList.name")}</th>
                        <th>{t("departmentList.code")}</th>
                        <th>{t("departmentList.status")}</th>
                        <th>{t("departmentList.action")}</th>
                    </tr>
                </thead>

                <tbody>
                    {deptList.length === 0 ? (
                        <tr>
                            <td colSpan="4">{t("departmentList.noData")}</td>
                        </tr>
                    ) : (
                        deptList.map(d => (
                            <tr key={d.departmentId}>
                                <td>{d.departmentName}</td>
                                <td>{d.departmentCode}</td>
                                <td>
                                    {d.status
                                        ? t("departmentList.active")
                                        : t("departmentList.inactive")}
                                </td>
                                <td>
                                    <button
                                        onClick={() => onEdit(d)}
                                        className="UpdateButton"
                                    >
                                        {t("departmentList.edit")}
                                    </button>

                                    <button
                                        onClick={() => handleDelete(d.departmentId)}
                                        className="DeleteButton"
                                    >
                                        {t("departmentList.delete")}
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
                    {t("departmentList.prev")}
                </button>

                <span>
                    {t("departmentList.page")} {page + 1} {t("departmentList.of")} {totalPages}
                </span>

                <button
                    disabled={page + 1 === totalPages}
                    onClick={() => setPage(page + 1)}
                >
                    {t("departmentList.next")}
                </button>

            </div>

            {message && <p>{message}</p>}
        </div>
    );
}

export default DepartmentListComponent;