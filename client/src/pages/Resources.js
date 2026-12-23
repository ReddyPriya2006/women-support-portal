import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import API_BASE_URL from "../apiBaseUrl";

function Resources() {

    const { t } = useTranslation();

    const [resources, setResources] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [loading, setLoading] = useState(true);
    const [favourites, setFavourites] = useState([]);

    const token = localStorage.getItem("userToken");

    // Get All Resources
    useEffect(() => {

        fetch(`${API_BASE_URL}/api/resources`)
            .then((response) => response.json())
            .then((data) => {
                setResources(data.resources || []);
                setLoading(false);
            })
            .catch((error) => {
                console.log(error);
                setLoading(false);
            });

    }, []);

    // Get User Favourites
    useEffect(() => {

        if (token) {

            fetch(`${API_BASE_URL}/api/favourites`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
                .then((response) => response.json())
                .then((data) => {

                    if (data.success) {
                        setFavourites(
                            data.favourites.map((item) => item._id)
                        );
                    }

                })
                .catch((error) => console.log(error));

        }

    }, [token]);

    // Add or Remove Favourite
    const handleFavourite = async (resourceId) => {

        if (!token) {
            alert(t("loginToFavourite"));
            return;
        }

        const isFavourite = favourites.includes(resourceId);

        try {

            const response = await fetch(
                `${API_BASE_URL}/api/favourites/${resourceId}`,
                {
                    method: isFavourite ? "DELETE" : "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (data.success) {

                if (isFavourite) {

                    setFavourites(
                        favourites.filter((id) => id !== resourceId)
                    );

                } else {

                    setFavourites([...favourites, resourceId]);

                }

            }

            alert(data.message);

        } catch (error) {

            console.log(error);
            alert(t("somethingWrong"));

        }

    };

    // Search and Category Filter
    const filteredResources = resources.filter((resource) => {

        const matchesSearch = (resource.title || "")
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || resource.category === category;

        return matchesSearch && matchesCategory;

    });

    // Category Translations
    const getCategoryName = (value) => {

        const categoryNames = {
            "All": "all",
            "Women's Rights": "womensRights",
            "Government Schemes": "governmentSchemes",
            "Helplines": "helplines",
            "Support Organizations": "supportOrganizations"
        };

        return t(categoryNames[value] || value);

    };

    // Website Link Fix
    const getWebsiteUrl = (websiteLink) => {

        const url = websiteLink.trim();

        if (/^https?:\/\//i.test(url)) {
            return url;
        }

        return `https://${url}`;

    };

    return (

        <div className="container resources-page">

            <h1>{t("resourcesTitle")}</h1>

            <p>{t("resourcesDescription")}</p>

            {/* Search and Category Filter */}

            <div className="filter-section">

                <input
                    type="text"
                    placeholder={t("searchPlaceholder")}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >

                    <option value="All">
                        {t("selectCategory")}
                    </option>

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

            </div>

            {/* Resources List */}

            {loading ? (

                <p>{t("loading")}</p>

            ) : filteredResources.length === 0 ? (

                <p>{t("noResources")}</p>

            ) : (

                <div className="resource-list">

                    {filteredResources.map((resource) => (

                        <div className="service-card" key={resource._id}>

                            <h3>{resource.title}</h3>

                            <p>
                                <strong>{t("category")}:</strong>{" "}
                                {getCategoryName(resource.category)}
                            </p>

                            <p>{resource.description}</p>

                            {resource.contactNumber && (

                                <p>
                                    <strong>{t("contact")}:</strong>{" "}
                                    {resource.contactNumber}
                                </p>

                            )}

                            {/* Website Link */}

                            {resource.websiteLink && (

                                <a
                                    href={getWebsiteUrl(resource.websiteLink)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {t("visitWebsite")}
                                </a>

                            )}

                            {/* Favourite Button */}

                            <button
                                className="favourite-button"
                                onClick={() =>
                                    handleFavourite(resource._id)
                                }
                            >

                                {favourites.includes(resource._id)
                                    ? t("removeFavourite")
                                    : t("addFavourite")}

                            </button>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default Resources;