import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import API_BASE_URL from "../apiBaseUrl";

function AdminDashboard() {
    const { t } = useTranslation();

    const [resources, setResources] = useState([]);
    const [editId, setEditId] = useState(null);

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("Women's Rights");
    const [description, setDescription] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [websiteLink, setWebsiteLink] = useState("");

    const token = localStorage.getItem("adminToken");

    const fetchResources = () => {
        fetch(`${API_BASE_URL}/api/resources`)
            .then((response) => response.json())
            .then((data) => setResources(data.resources || []))
            .catch((error) => console.log(error));
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const handleEdit = (resource) => {
        setEditId(resource._id);
        setTitle(resource.title);
        setCategory(resource.category);
        setDescription(resource.description);
        setContactNumber(resource.contactNumber || "");
        setWebsiteLink(resource.websiteLink || "");
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/resources/${editId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        title,
                        category,
                        description,
                        contactNumber,
                        websiteLink
                    })
                }
            );

            const data = await response.json();
            alert(data.success ? t("resourceUpdated") : data.message);

            if (data.success) {
                setEditId(null);
                fetchResources();
            }
        } catch (error) {
            alert(t("updateFailed"));
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm(t("confirmDeleteResource"))) {
            return;
        }

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/resources/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();
            alert(data.success ? t("resourceDeleted") : data.message);

            if (data.success) {
                fetchResources();
            }
        } catch (error) {
            alert(t("deleteFailed"));
        }
    };

    const getCategoryName = (value) => {
        const categoryNames = {
            "Women's Rights": "womensRights",
            "Government Schemes": "governmentSchemes",
            "Helplines": "helplines",
            "Support Organizations": "supportOrganizations"
        };

        return t(categoryNames[value] || value);
    };

    return (
        <div className="container admin-dashboard">

            <h1>{t("adminDashboardTitle")}</h1>

            <div className="admin-header">
                <h2>{t("manageResources")}</h2>

                <button
                    className="add-resource-btn"
                    onClick={() => window.location.href = "/add-resource"}
                >
                    + {t("addNewResource")}
                </button>
            </div>

            <p className="total-resources">
                {t("totalResources")}: {resources.length}
            </p>

            {editId && (
                <div className="register-form">
                    <h2>{t("editResource")}</h2>

                    <form onSubmit={handleUpdate}>
                        <input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder={t("title")}
                            required
                        />

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="Women's Rights">
                                {t("womensRights")}
                            </option>
                            <option value="Government Schemes">
                                {t("governmentSchemes")}
                            </option>
                            <option value="Helplines">
                                {t("helplines")}
                            </option>
                            <option value="Support Organizations">
                                {t("supportOrganizations")}
                            </option>
                        </select>

                        <textarea
                            rows="6"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder={t("description")}
                            minLength="20"
                            required
                        />

                        <input
                            value={contactNumber}
                            onChange={(e) => setContactNumber(e.target.value)}
                            placeholder={t("contactNumber")}
                        />

                        <input
                            value={websiteLink}
                            onChange={(e) => setWebsiteLink(e.target.value)}
                            placeholder={t("websiteLink")}
                        />

                        <button type="submit">
                            {t("updateResource")}
                        </button>

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => setEditId(null)}
                        >
                            {t("cancel")}
                        </button>
                    </form>
                </div>
            )}

            <div className="resource-list">
                {resources.length === 0 ? (
                    <p>{t("noResources")}</p>
                ) : (
                    resources.map((resource) => (
                        <div className="service-card" key={resource._id}>

                            <h3>{resource.title}</h3>

                            <p>{getCategoryName(resource.category)}</p>

                            <p>{resource.description}</p>

                            <div className="admin-actions">

                                <button
                                    className="edit-btn"
                                    onClick={() => handleEdit(resource)}
                                >
                                    {t("edit")}
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => handleDelete(resource._id)}
                                >
                                    {t("delete")}
                                </button>

                            </div>
                        </div>
                    ))
                )}
            </div>

        </div>
    );
}

export default AdminDashboard;