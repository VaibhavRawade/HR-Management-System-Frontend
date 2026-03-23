import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import LeaveFormComponent from "./LeaveFormComponent";
import LeaveListComponent from "./LeaveListComponent";
import "../css/MasterCommon.css";


function LeavePage() {

    const [selectedLeave, setSelectedLeave] = useState(null);
    const [refresh, setRefresh] = useState(false);

      const { t } = useTranslation(); // ✅

    function handleSuccess() {
        setRefresh(!refresh);
        setSelectedLeave(null); // reset after save
    }

    return (
        <div className="master-container">

           <h1 className="master-title">
                {t("leaveTypes.titles")}
            </h1>

            {/* 🔥 MAIN LAYOUT */}
            <div className="master-content">

                {/* LEFT SIDE → FORM */}
                <div className="master-card">
                    <LeaveFormComponent
                        selectedLeave={selectedLeave}
                        onSuccess={handleSuccess}
                        clearSelection={() => setSelectedLeave(null)}
                    />
                </div>

                {/* RIGHT SIDE → LIST */}
                <div className="master-list-card">
                    <LeaveListComponent
                        onEdit={setSelectedLeave}
                        refresh={refresh}
                    />
                </div>

            </div>

        </div>
    );
}

export default LeavePage;