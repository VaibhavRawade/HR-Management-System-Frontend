import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/UserService.jsx";
import "./UserLoginForm.css";
import companyImg from "../../images/company.jpg"; 
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";

function UserLoginForm({ setIsLoggedIn }) {
  const [mobileno, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null); // store translation key

  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { setRoleName, setEmpId } = useAuth();

  const [currentLang, setCurrentLang] = useState("en");

  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "en";
    setCurrentLang(savedLang);
    i18n.changeLanguage(savedLang);
  }, [i18n]);

  const toggleLanguage = () => {
    const newLang = currentLang === "en" ? "mr" : "en";
    i18n.changeLanguage(newLang).then(() => setCurrentLang(newLang)); // force re-render
    localStorage.setItem("lang", newLang);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobileno)) {
      setMessage({ key: "mobile_invalid" }); // use translation key
      return;
    }

    if (!password) {
      setMessage({ key: "password_required" });
      return;
    }

    
loginUser({ mobileno, password })
  .then((res) => {
    // res = ApiResponse
    if (res.status === 200 && res.data?.token) {
      const normalizedRoleName = res.data.roleName.replace(/^role\./, "");

      // Save token & role info
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("roleName", normalizedRoleName);
      localStorage.setItem("empId", res.data.empId);

      setRoleName(normalizedRoleName);
      setEmpId(res.data.empId);

      // Success message (i18n)
      setMessage({ key: t("login_success") });

      // Navigate based on role
      if (normalizedRoleName === "EMPLOYEE") {
        navigate("/dashboard/employee-dashboard");
      } else {
        navigate("/dashboard");
      }
    } else {
      // Either 200 without token or other status codes
      setMessage({ key: t(res.message || "login_failed") });
    }
  })
 .catch((err) => {
  const status = err.response?.status;
  const backendMessage = err.response?.data?.message;

  if (!err.response) {
    setMessage({ key: t("network_error") });
  } else if (status === 401) {
    // Map all possible backend messages to i18n keys
    let msgKey = "invalid_credentials"; // default
    if (backendMessage?.includes("mobile") || backendMessage?.includes("password")) {
      msgKey = "invalid_credentials";
    }
    setMessage({ key: t(msgKey) });
  } else if (status === 400) {
    setMessage({ key: t("bad_request") });
  } else if (status === 500) {
    setMessage({ key: t("internal_server_error") });
  } else {
    setMessage({ key: t("unknown_error") });
  }
});

  
  };

  return (
    <div className="page-container">
      <header className="header">
        {t("app_name")}
        <button onClick={toggleLanguage} className="lang-btn">
          {currentLang === "en" ? "मराठी" : "ENGLISH"}
        </button>
      </header>

      <main className="main-content">
        <div className="login-container">
          <form className="employee-form" onSubmit={handleSubmit}>
            <h2>{t("login")}</h2>

            <div className="input-group">
              <label htmlFor="mobile">{t("mobile_label")}</label>
              <input
                id="mobile"
                type="text"
                placeholder={t("mobile_placeholder")}
                value={mobileno}
                maxLength="10"
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) setMobile(value);
                }}
              />

              <label htmlFor="password">{t("password_label")}</label>
              <input
                id="password"
                type="password"
                placeholder={t("password_placeholder")}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit">{t("login")}</button>

            {message && (
              <p className={message.key === "login_success" ? "success" : "error"}>
                {t(message.key)}
              </p>
            )}
          </form>

          <div className="login-image">
            <img src={companyImg} alt="Company" />
          </div>
        </div>
      </main>

      <footer className="footer">
        {t("footer_text", { year: new Date().getFullYear() })}
      </footer>
    </div>
  );
}

export default UserLoginForm;