import React, { useEffect, useState } from "react";
import {
    getAllLeaveTypes,
    deleteLeaveType,
    searchLeaveTypes
} from "../../services/LeaveTypeService";
import { useTranslation } from "react-i18next";

function LeaveListComponent({ onEdit, refresh }) {

    const { t } = useTranslation(); // ✅ i18n

    const [leaveList, setLeaveList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [searchName, setSearchName] = useState("");

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const size = 5;

    useEffect(() => {
        loadLeaveTypes(page);
    }, [page, refresh]);

    function loadLeaveTypes(currentPage) {
        setLoading(true);

        const apiCall =
            searchName && searchName.trim() !== ""
                ? searchLeaveTypes(searchName, currentPage, size)
                : getAllLeaveTypes(currentPage, size);

        apiCall
            .then(res => {
                setLeaveList(res.data.content);
                setTotalPages(res.data.totalPages);
                setPage(res.data.number);

                if (res.data.content.length === 0) {
                    setMessage(t("leaveList.noData"));
                }
            })
            .catch(() => setMessage(t("leaveList.loadError")))
            .finally(() => setLoading(false));
    }

    function handleDelete(id) {
        if (!window.confirm(t("leaveList.deleteConfirm"))) return;

        deleteLeaveType(id)
            .then(() => {
                setMessage(t("leaveList.deleted"));
                loadLeaveTypes(page);
            })
            .catch(() => setMessage(t("leaveList.deleteError")));
    }

    function handleSearch() {
        setPage(0);
        loadLeaveTypes(0);
    }

    return (
        <div className="master-table-container">

            {/* SEARCH */}
            <div className="master-search">
                <input
                    type="text"
                    placeholder={t("leaveList.searchPlaceholder")}
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
                <button onClick={handleSearch}>
                    {t("leaveList.search")}
                </button>
            </div>

            {loading && <p>{t("leaveList.loading")}</p>}

            {/* TABLE */}
            <table className="master-table">
                <thead>
                    <tr>
                        <th>{t("leaveList.name")}</th>
                        <th>{t("leaveList.code")}</th>
                        <th>{t("leaveList.description")}</th>
                        <th>{t("leaveList.status")}</th>
                        <th>{t("leaveList.action")}</th>
                    </tr>
                </thead>

                <tbody>
                    {leaveList.length === 0 ? (
                        <tr>
                            <td colSpan="5">{t("leaveList.noData")}</td>
                        </tr>
                    ) : (
                        leaveList.map(l => (
                            <tr key={l.leaveTypeId}>
                                <td>{l.leaveTypeName}</td>
                                <td>{l.leaveTypeCode}</td>
                                <td>{l.description}</td>
                                <td>
                                    {l.status
                                        ? t("leaveList.active")
                                        : t("leaveList.inactive")}
                                </td>
                                <td>
                                    <button
                                        onClick={() => onEdit(l)}
                                        className="UpdateButton"
                                    >
                                        {t("leaveList.edit")}
                                    </button>

                                    <button
                                        onClick={() => handleDelete(l.leaveTypeId)}
                                        className="DeleteButton"
                                    >
                                        {t("leaveList.delete")}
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
                    {t("leaveList.prev")}
                </button>

                <span>
                    {t("leaveList.page")} {page + 1} {t("leaveList.of")} {totalPages}
                </span>

                <button
                    disabled={page + 1 === totalPages}
                    onClick={() => setPage(page + 1)}
                >
                    {t("leaveList.next")}
                </button>

            </div>

            {message && <p>{message}</p>}
        </div>
    );
}

export default LeaveListComponent;