import React, { useState } from "react";
import RoleFormComponent from "./RoleFormComponent";
import RoleListComponent from "./RoleListComponent";
import "../css/MasterCommon.css";
import { useTranslation } from "react-i18next";


function RolePage() {

    const [selectedRole, setSelectedRole] = useState(null);
    const [refresh, setRefresh] = useState(false);

     const { t } = useTranslation(); // ✅

    function handleSuccess() {
        setRefresh(!refresh);
        setSelectedRole(null); // reset after save
    }

    return (
        <div className="master-container">

          <h1 className="master-title">
            {t("roless.title")}
        </h1>

            {/* 🔥 MAIN LAYOUT */}
            <div className="master-content">

                {/* LEFT SIDE → FORM */}
                <div className="master-card">
                    <RoleFormComponent
                        selectedRole={selectedRole}
                        onSuccess={handleSuccess}
                        clearSelection={() => setSelectedRole(null)}
                    />
                </div>

                {/* RIGHT SIDE → LIST */}
                <div className="master-list-card">
                    <RoleListComponent
                        onEdit={setSelectedRole}
                        refresh={refresh}
                    />
                </div>

            </div>

        </div>
    );
}

export default RolePage;