import React, { useState } from "react";
import DepartmentFormComponent from "./DepartmentFormComponent";
import DepartmentListComponent from "./DepartmentListComponent";
import "../css/MasterCommon.css";
import { useTranslation } from "react-i18next";


function DepartmentPage() {

    const [selectedDept, setSelectedDept] = useState(null);
    const [refresh, setRefresh] = useState(false);

    const { t } = useTranslation(); // ✅

    function handleSuccess() {
        setRefresh(!refresh);
        setSelectedDept(null); // reset after save
    }

    return (
        <div className="master-container">

        <h1 className="master-title">
            {t("departments.titles")}
        </h1>

            {/* 🔥 SAME LAYOUT AS USER */}
            <div className="master-content">

                {/* LEFT → FORM */}
                <div className="master-card">
                    <DepartmentFormComponent
                        selectedDept={selectedDept}
                        onSuccess={handleSuccess}
                        clearSelection={() => setSelectedDept(null)}
                    />
                </div>

                {/* RIGHT → LIST */}
                <div className="master-list-card">
                    <DepartmentListComponent
                        onEdit={setSelectedDept}
                        refresh={refresh}
                    />
                </div>

            </div>

        </div>
    );
}

export default DepartmentPage;