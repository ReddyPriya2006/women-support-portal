import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import API_BASE_URL from "../apiBaseUrl";

function MyFavourites() {

    const { t } = useTranslation();

    const [favourites, setFavourites] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("userToken");

    useEffect(() => {
        if (!token) {
            setLoading(false);
            return;
        }

        fetch(`${API_BASE_URL}/api/favourites`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.success) {
                    setFavourites(data.favourites);
                }
                setLoading(false);
            })
            .catch((error) => {
                console.log(error);
                setLoading(false);
            });
    }, [token]);

    const removeFavourite = async (resourceId) => {
        try {
            const response = await fetch(
                `${API_BASE_URL}/api/favourites/${resourceId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (data.success) {
                setFavourites((previousFavourites) =>
                    previousFavourites.filter(
                        (item) => item._id !== resourceId
                    )
                );

                alert(t("favouriteRemoved"));
            } else {
                alert(data.message);
            }

        } catch (error) {
            console.log(error);
            alert(t("somethingWrong"));
        }
    };

    if (!token) {
        return (
            <div className="container">
                <h2>{t("loginToViewFavourites")}</h2>
            </div>
        );
    }

    return (
        <div className="container">

            <h1>{t("favouritesTitle")} ❤️</h1>

            {loading ? (
                <p>{t("loadingFavourites")}</p>
            ) : favourites.length === 0 ? (
                <p>{t("noFavourites")}</p>
            ) : (
                <div className="resource-list">

                    {favourites.map((resource) => (

                        <div className="service-card" key={resource._id}>

                            <h3>{resource.title}</h3>

                            <p>
                                <strong>{t("category")}:</strong>{" "}
                                {resource.category}
                            </p>

                            <p>{resource.description}</p>

                            {resource.contactNumber && (
                                <p>
                                    <strong>{t("contact")}:</strong>{" "}
                                    {resource.contactNumber}
                                </p>
                            )}

                            {resource.websiteLink && (
                                <a
                                    href={resource.websiteLink}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {t("visitWebsite")}
                                </a>
                            )}

                            <button
                                className="favourite-button"
                                onClick={() =>
                                    removeFavourite(resource._id)
                                }
                            >
                                {t("removeFavourite")}
                            </button>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default MyFavourites;