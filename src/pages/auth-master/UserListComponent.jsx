import React, { useEffect, useState } from "react";
import {
    getAllUsers,
    deleteUser,
    searchUsers
} from "../../services/UserService";
import { useTranslation } from "react-i18next";

function UserListComponent({ onEdit, refresh }) {

    const { t } = useTranslation(); // ✅

    const [userList, setUserList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [searchName, setSearchName] = useState("");

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const size = 5;

    useEffect(() => {
        loadUsers(page);
    }, [page, refresh]);

    function loadUsers(currentPage) {
        setLoading(true);

        const apiCall =
            searchName && searchName.trim() !== ""
                ? searchUsers(searchName, currentPage, size)
                : getAllUsers(currentPage, size);

        apiCall
            .then(res => {
                setUserList(res.data.content);
                setTotalPages(res.data.totalPages);
                setPage(res.data.number);

                if (res.data.content.length === 0) {
                    setMessage(t("userList.noData"));
                }
            })
            .catch(() => setMessage(t("userList.loadError")))
            .finally(() => setLoading(false));
    }

    function handleDelete(id) {
        if (!window.confirm(t("userList.deleteConfirm"))) return;

        deleteUser(id)
            .then(() => {
                setMessage(t("userList.deleted"));
                loadUsers(page);
            })
            .catch(() => setMessage(t("userList.deleteError")));
    }

    function handleSearch() {
        setPage(0);
        loadUsers(0);
    }

    return (
        <div className="master-table-container">

            {/* SEARCH */}
            <div className="master-search">
                <input
                    type="text"
                    placeholder={t("userList.searchPlaceholder")}
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
                <button onClick={handleSearch}>
                    {t("userList.search")}
                </button>
            </div>

            {loading && <p>{t("userList.loading")}</p>}

            {/* TABLE */}
            <table className="master-table">
                <thead>
                    <tr>
                        <th>{t("userList.name")}</th>
                        <th>{t("userList.mobile")}</th>
                        <th>{t("userList.email")}</th>
                        <th>{t("userList.role")}</th>
                        <th>{t("userList.action")}</th>
                    </tr>
                </thead>

                <tbody>
                    {userList.length === 0 ? (
                        <tr>
                            <td colSpan="5">{t("userList.noData")}</td>
                        </tr>
                    ) : (
                        userList.map(u => (
                            <tr key={u.id}>
                                <td>{u.name}</td>
                                <td>{u.mobile}</td>
                                <td>{u.email}</td>
                                <td>{u.roleName}</td>
                                <td>
                                    <button
                                        onClick={() => onEdit(u)}
                                        className="UpdateButton"
                                    >
                                        {t("userList.edit")}
                                    </button>

                                    <button
                                        onClick={() => handleDelete(u.id)}
                                        className="DeleteButton"
                                    >
                                        {t("userList.delete")}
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
                    {t("userList.prev")}
                </button>

                <span>
                    {t("userList.page")} {page + 1} {t("userList.of")} {totalPages}
                </span>

                <button
                    disabled={page + 1 === totalPages}
                    onClick={() => setPage(page + 1)}
                >
                    {t("userList.next")}
                </button>

            </div>

            {message && <p>{message}</p>}
        </div>
    );
}

export default UserListComponent;