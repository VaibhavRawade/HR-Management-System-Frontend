import Header from "./Header";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import "./Layout.css";

function MainLayout() {
    return (
        <div className="layout">

            <Header />

            <div className="main">
                <Sidebar />

                <div className="main-content">
                    <Outlet /> {/* 🔥 dynamic component load */}
                </div>
            </div>

        </div>
    );
}

export default MainLayout;