import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";

function Header() {
    const { roleName } = useAuth(); // could be "role.ADMIN" or "EMPLOYEE"
    const { t, i18n } = useTranslation();

    const [currentLang, setCurrentLang] = useState("en");

    useEffect(() => {
        const savedLang = localStorage.getItem("lang") || "en";
        setCurrentLang(savedLang);
        i18n.changeLanguage(savedLang);
    }, [i18n]);

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("roleId");
        localStorage.removeItem("roleName");
        localStorage.removeItem("empId");
        window.location.href = "/login";
    };

    const toggleLanguage = () => {
        const newLang = currentLang === "en" ? "mr" : "en";
        i18n.changeLanguage(newLang);
        localStorage.setItem("lang", newLang);
        setCurrentLang(newLang);
    };

    return (
        <div className="header">
            <div className="logo">{t("app_name")}</div>

            <div className="header-right">
                <button onClick={toggleLanguage} className="lang-btn">
                    {currentLang === "en" ? "मराठी" : "EN"}
                </button>

                {/* FIXED: translate role name correctly */}
               <span className="user-name">{roleName ? t(`role.${roleName}`) : ""}</span>

                <button onClick={logout} className="logout-btn">
                    {t("logout")}
                </button>
            </div>
        </div>
    );
}

export default Header;