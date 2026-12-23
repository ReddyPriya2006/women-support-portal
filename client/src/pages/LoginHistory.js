import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import API_BASE_URL from "../apiBaseUrl";

function LoginHistory() {
    const { t } = useTranslation();
    const [entries, setEntries] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("adminToken");

        if (!token) {
            setError(t("loginHistoryUnauthorized"));
            setLoading(false);
            return;
        }

        fetch(`${API_BASE_URL}/api/auth/login-history`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(async (response) => {
                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(data.message || t("loginHistoryError"));
                }

                setEntries(data.entries);
            })
            .catch((requestError) => setError(requestError.message))
            .finally(() => setLoading(false));
    }, [t]);

    return (
        <main className="container login-history">
            <h1>{t("loginHistoryTitle")}</h1>
            <p>{t("loginHistoryDescription")}</p>

            {loading && <p>{t("loginHistoryLoading")}</p>}
            {error && <p className="login-history-error" role="alert">{error}</p>}

            {!loading && !error && entries.length === 0 && (
                <p>{t("noLoginHistory")}</p>
            )}

            {!loading && !error && entries.length > 0 && (
                <div className="login-history-table-wrap">
                    <table className="login-history-table">
                        <thead>
                            <tr>
                                <th>{t("loginHistoryName")}</th>
                                <th>{t("loginHistoryEmail")}</th>
                                <th>{t("loginHistoryRole")}</th>
                                <th>{t("loginHistoryDate")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {entries.map((entry) => (
                                <tr key={entry._id}>
                                    <td>{entry.name}</td>
                                    <td>{entry.email}</td>
                                    <td>{entry.role}</td>
                                    <td>{new Date(entry.loginAt).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <Link to="/admin-dashboard">{t("adminDashboardTitle")}</Link>
        </main>
    );
}

export default LoginHistory;
