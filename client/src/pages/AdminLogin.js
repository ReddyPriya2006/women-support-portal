import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import API_BASE_URL from "../apiBaseUrl";

function AdminLogin() {
    const { t } = useTranslation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/auth/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (response.ok && data.success) {
                localStorage.setItem("adminToken", data.token);
                localStorage.setItem("adminName", data.admin.name);

                window.location.href = "/admin-dashboard";
            } else {
                setMessage(data.message || t("adminLoginError"));
            }

        } catch (error) {
            console.error("Admin Login Error:", error);
            setMessage(t("adminLoginFailed"));
        }
    };

    return (
        <div className="container register-form">

            <h1>{t("adminLoginTitle")}</h1>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder={t("enterAdminEmail")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder={t("enterAdminPassword")}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    {t("login")}
                </button>

            </form>

            {message && <p>{message}</p>}

        </div>
    );
}

export default AdminLogin;