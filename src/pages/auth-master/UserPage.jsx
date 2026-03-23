
import React, { useState } from "react";
import UserFormComponent from "./UserFormComponent";
import UserListComponent from "./UserListComponent";
import "../css/MasterCommon.css";
import { useTranslation } from "react-i18next";


function UserPage() {

    const [selectedUser, setSelectedUser] = useState(null);
    const [refresh, setRefresh] = useState(false);

    const { t } = useTranslation(); // ✅
    

    function handleSuccess() {
        setRefresh(!refresh);
        setSelectedUser(null); // reset after save
    }

    return (
        <div className="master-container">

            <h1 className="master-title">
                {t("user.title")}
            </h1>
            

            {/* 🔥 MAIN LAYOUT */}
            <div className="master-content">

                {/* LEFT SIDE → FORM */}
                <div className="master-card">
                    <UserFormComponent
                        selectedUser={selectedUser}
                        onSuccess={handleSuccess}
                        clearSelection={() => setSelectedUser(null)}
                    />
                </div>

                {/* RIGHT SIDE → LIST */}
                <div className="master-list-card">
                    <UserListComponent
                        onEdit={setSelectedUser}
                        refresh={refresh}
                    />
                </div>

            </div>

        </div>
    );
}

export default UserPage;

