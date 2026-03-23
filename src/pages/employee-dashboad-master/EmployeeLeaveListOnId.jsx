import React, { useEffect, useState } from "react";
import { getEmployeeLeaves } from "../../services/EmployeeServices";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";

function EmployeeLeaveListOnId() {

    const [leaveList, setLeaveList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const size = 5;

    const { empId } = useAuth();
    const { t } = useTranslation();

    const employeeId = Number(empId);

    useEffect(() => {
        if (employeeId) {
            loadLeaves(page);
        }
    }, [page, employeeId]);

    function loadLeaves(currentPage) {
        setLoading(true);

        getEmployeeLeaves(employeeId, currentPage, size)
            .then(res => {
                const data = res.data.data;

                setLeaveList(data.content);
                setTotalPages(data.totalPages);
                setPage(data.number);

                if (data.content.length === 0) {
                    setMessage(t("leaveTable.noRecords"));
                } else {
                    setMessage("");
                }
            })
            .catch(() => setMessage(t("leaveTable.errorLoading")))
            .finally(() => setLoading(false));
    }

    return (
        <div className="master-table-container">

            {loading && <p>{t("common.loading")}</p>}

            {/* TABLE */}
            <table className="master-table">
                <thead>
                    <tr>
                        <th>{t("leaveTable.leaveType")}</th>
                        <th>{t("leaveTable.fromDate")}</th>
                        <th>{t("leaveTable.toDate")}</th>
                        <th>{t("leaveTable.status")}</th>
                    </tr>
                </thead>

                <tbody>
                    {leaveList.length === 0 ? (
                        <tr>
                            <td colSpan="4">{t("leaveTable.noRecords")}</td>
                        </tr>
                    ) : (
                        leaveList.map((l, index) => (
                            <tr key={index}>
                                <td>{l.leaveType}</td>
                                <td>{l.fromDate}</td>
                                <td>{l.toDate}</td>
                                <td>
                                    {l.status === "Approved" ? t("status.approved") :
                                     l.status === "Pending" ? t("status.pending") :
                                     t("status.rejected")}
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
                    {t("pagination.prev")}
                </button>

                <span>
                    {t("pagination.page")} {page + 1} {t("pagination.of")} {totalPages}
                </span>

                <button
                    disabled={page + 1 === totalPages}
                    onClick={() => setPage(page + 1)}
                >
                    {t("pagination.next")}
                </button>

            </div>

            {message && <p>{message}</p>}
        </div>
    );
}

export default EmployeeLeaveListOnId;