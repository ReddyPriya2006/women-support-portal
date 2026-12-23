import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import API_BASE_URL from "../apiBaseUrl";

function UserRegister() {

    const { t } = useTranslation();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/users/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (data.success) {
                setMessage(t("registerSuccess"));

                setName("");
                setEmail("");
                setPassword("");
            } else {
                setMessage(t("registerError"));
            }

        } catch (error) {
            setMessage(t("registerFailed"));
        }
    };

    return (
        <div className="container register-form">

            <h1>{t("registrationTitle")}</h1>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    placeholder={t("enterName")}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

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
                    minLength="6"
                    required
                />

                <button type="submit">
                    {t("register")}
                </button>

            </form>

            {message && <p>{message}</p>}

        </div>
    );
}

export default UserRegister;