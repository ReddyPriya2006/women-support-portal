import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import API_BASE_URL from "../apiBaseUrl";

function UserLogin() {

    const { t } = useTranslation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/users/login`,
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

            if (data.success) {
                setMessage(t("loginSuccess"));

                localStorage.setItem("userToken", data.token);
                localStorage.setItem("userName", data.user.name);

                window.location.href = "/resources";
            } else {
                setMessage(t("loginError"));
            }

        } catch (error) {
            setMessage(t("loginFailed"));
        }
    };

    return (
        <div className="container register-form">

            <h1>{t("userLoginTitle")}</h1>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder={t("enterEmail")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder={t("enterPassword")}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <div className="forgot-password-link">
                    <Link to="/forgot-password">
                        {t("forgotPassword")}
                    </Link>
                </div>

                <button type="submit">{t("login")}</button>

            </form>

            {message && <p>{message}</p>}

        </div>
    );
}

export default UserLogin;