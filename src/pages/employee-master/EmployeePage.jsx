import React, { useState } from "react";
import EmployeeFormComponent from "./EmployeeFormComponent";
import EmployeeListComponent from "./EmployeeListComponent";
import "../css/MasterCommon.css";
import { useTranslation } from "react-i18next";

function EmployeePage() {

    const [selectedEmp, setSelectedEmp] = useState(null);
    const [refresh, setRefresh] = useState(false);

    const { t } = useTranslation();

    function handleSuccess() {
        setRefresh(!refresh);
        setSelectedEmp(null); // reset after save (important ✅)
    }

    return (
        <div className="master-container">

           <h1 className="master-title">
                {t("employeeMaster.title")}
            </h1>

            <div className="master-content">

                {/* LEFT → FORM */}
                <div className="master-card">
                    <EmployeeFormComponent
                        selectedEmp={selectedEmp}
                        onSuccess={handleSuccess}
                        clearSelection={() => setSelectedEmp(null)}
                    />
                </div>

                {/* RIGHT → LIST */}
                <div className="master-list-card">
                    <EmployeeListComponent
                        onEdit={setSelectedEmp}
                        refresh={refresh}
                    />
                </div>

            </div>

        </div>
    );
}

export default EmployeePage;