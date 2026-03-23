import React, { useEffect, useState } from "react";
import {
    getAllRoles,
    deleteRole,
    searchRoles
} from "../../services/RoleService";
import { useTranslation } from "react-i18next";

function RoleListComponent({ onEdit, refresh }) {

    const { t } = useTranslation(); // ✅

    const [roleList, setRoleList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [searchName, setSearchName] = useState("");

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const size = 5;

    useEffect(() => {
        loadRoles(page);
    }, [page, refresh]);

    function loadRoles(currentPage) {
        setLoading(true);

        const apiCall =
            searchName && searchName.trim() !== ""
                ? searchRoles(searchName, currentPage, size)
                : getAllRoles(currentPage, size);

        apiCall
            .then(res => {
                setRoleList(res.data.content);
                setTotalPages(res.data.totalPages);
                setPage(res.data.number);

                if (res.data.content.length === 0) {
                    setMessage(t("roleList.noData"));
                }
            })
            .catch(() => setMessage(t("roleList.loadError")))
            .finally(() => setLoading(false));
    }

    function handleDelete(id) {
        if (!window.confirm(t("roleList.deleteConfirm"))) return;

        deleteRole(id)
            .then(() => {
                setMessage(t("roleList.deleted"));
                loadRoles(page);
            })
            .catch(() => setMessage(t("roleList.deleteError")));
    }

    function handleSearch() {
        setPage(0);
        loadRoles(0);
    }

    return (
        <div className="master-table-container">

            {/* SEARCH */}
            <div className="master-search">
                <input
                    type="text"
                    placeholder={t("roleList.searchPlaceholder")}
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
                <button onClick={handleSearch}>
                    {t("roleList.search")}
                </button>
            </div>

            {loading && <p>{t("roleList.loading")}</p>}

            {/* TABLE */}
            <table className="master-table">
                <thead>
                    <tr>
                        <th>{t("roleList.name")}</th>
                        <th>{t("roleList.code")}</th>
                        <th>{t("roleList.status")}</th>
                        <th>{t("roleList.action")}</th>
                    </tr>
                </thead>

                <tbody>
                    {roleList.length === 0 ? (
                        <tr>
                            <td colSpan="4">{t("roleList.noData")}</td>
                        </tr>
                    ) : (
                        roleList.map(r => (
                            <tr key={r.roleId}>
                                <td>{r.roleName}</td>
                                <td>{r.roleCode}</td>
                                <td>
                                    {r.status
                                        ? t("roleList.active")
                                        : t("roleList.inactive")}
                                </td>
                                <td>
                                    <button
                                        onClick={() => onEdit(r)}
                                        className="UpdateButton"
                                    >
                                        {t("roleList.edit")}
                                    </button>

                                    <button
                                        onClick={() => handleDelete(r.roleId)}
                                        className="DeleteButton"
                                    >
                                        {t("roleList.delete")}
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
                    {t("roleList.prev")}
                </button>

                <span>
                    {t("roleList.page")} {page + 1} {t("roleList.of")} {totalPages}
                </span>

                <button
                    disabled={page + 1 === totalPages}
                    onClick={() => setPage(page + 1)}
                >
                    {t("roleList.next")}
                </button>

            </div>

            {message && <p>{message}</p>}
        </div>
    );
}

export default RoleListComponent;