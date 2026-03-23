import React, { useEffect, useState } from "react";
import { getAdminLeaves, approveLeaveAdmin } from "../../services/EmployeeServices";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";

function EmployeeLeaveList({ refresh }) {

    const [leaveList, setLeaveList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const size = 5;

    const { roleName } = useAuth();
    const { t } = useTranslation();

    useEffect(() => {
        loadLeaves(page);
    }, [page, refresh]);

    function loadLeaves(currentPage) {
        setLoading(true);

        getAdminLeaves(currentPage, size)
            .then(res => {
                setLeaveList(res.data.content);
                setTotalPages(res.data.totalPages);
                setPage(res.data.number);

                if (res.data.content.length === 0) {
                    setMessage(t("adminLeave.noRecords"));
                } else {
                    setMessage("");
                }
            })
            .catch(() => setMessage(t("adminLeave.errorLoading")))
            .finally(() => setLoading(false));
    }

    const handleApprove = async (employeeId, leaveId) => {
        if (!employeeId || isNaN(employeeId) || !leaveId || isNaN(leaveId)) {
            alert(t("adminLeave.invalidId"));
            return;
        }

        try {
            await approveLeaveAdmin(employeeId, leaveId);
            alert(t("adminLeave.approveSuccess"));
            loadLeaves(page);
        } catch (error) {
            console.error(error);
            alert(t("adminLeave.approveError"));
        }
    };

    return (
        <div className="master-table-container">

            {loading && <p>{t("common.loading")}</p>}

            {/* TABLE */}
            <table className="master-table">
                <thead>
                    <tr>
                        <th>{t("adminLeave.employee")}</th>
                        <th>{t("adminLeave.department")}</th>
                        <th>{t("adminLeave.role")}</th>
                        <th>{t("adminLeave.status")}</th>
                        <th>{t("adminLeave.fromDate")}</th>
                        <th>{t("adminLeave.toDate")}</th>

                        {roleName !== "HR" && (
                            <th>{t("adminLeave.action")}</th>
                        )}
                    </tr>
                </thead>

                <tbody>
                    {leaveList.length === 0 ? (
                        <tr>
                            <td colSpan="7">{t("adminLeave.noRecords")}</td>
                        </tr>
                    ) : (
                        leaveList.map((l, index) => (
                            <tr key={index}>
                                <td>{l.employeeName}</td>
                                <td>{l.departmentName}</td>
                                <td>{t(`role.${l.roleName}`)}</td>

                                <td>
                                    {l.status === "Approved" ? t("status.approved") :
                                     l.status === "Pending" ? t("status.pending") :
                                     t("status.rejected")}
                                </td>

                                <td>{l.fromDate}</td>
                                <td>{l.toDate}</td>

                                {roleName !== "HR" && (
                                    <td>
                                        {l.status === "Pending" && (
                                            <button onClick={() => handleApprove(Number(l.id), Number(l.leaveId))}>
                                                {t("adminLeave.approve")}
                                            </button>
                                        )}
                                    </td>
                                )}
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

export default EmployeeLeaveList;