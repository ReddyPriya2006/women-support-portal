import React, { useState } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    useNavigate
} from "react-router-dom";

import { useTranslation } from "react-i18next";
import "./App.css";

import Resources from "./pages/Resources";
import AdminLogin from "./pages/AdminLogin";
import UserRegister from "./pages/UserRegister";
import UserLogin from "./pages/UserLogin";
import ForgotPassword from "./pages/ForgotPassword";
import MyFavourites from "./pages/MyFavourites";
import AdminDashboard from "./pages/AdminDashboard";
import AddResource from "./pages/AddResource";
import LoginHistory from "./pages/LoginHistory";


function Home() {

    const navigate = useNavigate();
    const { t } = useTranslation();

    return (

        <div className="home-page">

            {/* Hero Section */}

            <div className="hero-section">

                <div className="hero-image">
                    <img
                        src="/images/sheconnect-women-hero.png"
                        alt="Women Empowerment"
                    />
                </div>

                <div className="hero-content">

                    <span className="hero-tagline">
                        {t("tagline")}
                    </span>

                    <h1>SHEConnect</h1>

                    <h2>
                        {t("welcome")}
                    </h2>

                    <p>
                        {t("description")}
                    </p>

                    <button onClick={() => navigate("/resources")}>
                        {t("exploreResources")}
                    </button>

                </div>

            </div>


            {/* About SHEConnect Section */}

            <section className="about-section">

                <div className="section-heading">
                    <span>ABOUT US</span>
                    <h2>About SHEConnect</h2>
                    <p>
                        Empowering women through information,
                        awareness and support.
                    </p>
                </div>

                <div className="about-content">

                    <div className="about-text">

                        <h3>A Platform for Every Woman</h3>

                        <p>
                            SHEConnect is a women support and awareness
                            portal designed to provide useful information
                            and support resources in one place.
                        </p>

                        <p>
                            Our platform helps women explore their rights,
                            government schemes, important helpline numbers
                            and trusted support organizations.
                        </p>

                        <p>
                            Our goal is to create awareness, encourage
                            independence and help women access the
                            information they need.
                        </p>

                        <button
                            onClick={() => navigate("/resources")}
                            className="about-button"
                        >
                            Explore Resources
                        </button>

                    </div>

                    <div className="about-highlight">

                        <div className="about-icon">💜</div>

                        <h3>Empowerment Through Awareness</h3>

                        <p>
                            Knowledge creates confidence.
                            Support creates strength.
                            Together, we can build a better tomorrow.
                        </p>

                    </div>

                </div>

            </section>


            {/* Our Services Section */}

            <section className="services-section">

                <div className="section-heading">

                    <span>WHAT WE OFFER</span>

                    <h2>Our Services</h2>

                    <p>
                        Explore important information and support
                        services available through SHEConnect.
                    </p>

                </div>


                <div className="services-grid">

                    <div className="home-service-card">

                        <div className="service-icon">⚖️</div>

                        <h3>Women's Rights</h3>

                        <p>
                            Learn about women's rights, legal awareness
                            and protection available for women.
                        </p>

                        <button onClick={() => navigate("/resources")}>
                            Explore More →
                        </button>

                    </div>


                    <div className="home-service-card">

                        <div className="service-icon">🏛️</div>

                        <h3>Government Schemes</h3>

                        <p>
                            Discover government schemes and opportunities
                            designed to support women's development.
                        </p>

                        <button onClick={() => navigate("/resources")}>
                            Explore More →
                        </button>

                    </div>


                    <div className="home-service-card">

                        <div className="service-icon">📞</div>

                        <h3>Helplines</h3>

                        <p>
                            Find important helpline numbers and
                            information about available support services.
                        </p>

                        <button onClick={() => navigate("/resources")}>
                            Explore More →
                        </button>

                    </div>


                    <div className="home-service-card">

                        <div className="service-icon">🤝</div>

                        <h3>Support Organizations</h3>

                        <p>
                            Connect with organizations that provide
                            guidance, assistance and support for women.
                        </p>

                        <button onClick={() => navigate("/resources")}>
                            Explore More →
                        </button>

                    </div>

                </div>

            </section>


            {/* Call To Action Section */}

            <section className="home-cta">

                <h2>Knowledge is Power. Support is Strength.</h2>

                <p>
                    Take the first step towards awareness and empowerment.
                    Explore the resources available on SHEConnect.
                </p>

                <button onClick={() => navigate("/resources")}>
                    Explore All Resources
                </button>

            </section>

        </div>

    );

}


function App() {

    const { t, i18n } = useTranslation();

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("userToken")
    );

    const handleLogout = () => {

        localStorage.removeItem("userToken");
        localStorage.removeItem("userName");

        setIsLoggedIn(false);

        window.location.href = "/login";

    };

    const handleLanguageChange = (e) => {

        const selectedLanguage = e.target.value;

        i18n.changeLanguage(selectedLanguage);

        localStorage.setItem("language", selectedLanguage);

    };

    return (

        <BrowserRouter>

            {/* Navbar */}

            <nav className="navbar">

                <Link to="/" className="brand-name">

                    <img
                        src="/images/sheconnect-logo.png"
                        alt="SHEConnect Logo"
                    />

                    <span>SHEConnect</span>

                </Link>


                <div className="nav-links">

                    <Link to="/">
                        {t("home")}
                    </Link>

                    <Link to="/resources">
                        {t("resources")}
                    </Link>

                    <Link to="/admin">
                        {t("adminLogin")}
                    </Link>

                    {localStorage.getItem("adminToken") && (
                        <Link to="/admin/login-history">
                            {t("loginHistoryTitle")}
                        </Link>
                    )}

                    <Link to="/register">
                        {t("register")}
                    </Link>

                    <Link to="/login">
                        {t("userLogin")}
                    </Link>

                    <Link to="/favourites">
                        {t("favourites")} ❤️
                    </Link>

                    {isLoggedIn && (

                        <button onClick={handleLogout}>
                            {t("logout")}
                        </button>

                    )}

                    <select
                        className="language-select"
                        value={i18n.language}
                        onChange={handleLanguageChange}
                        aria-label={t("language")}
                    >

                        <option value="en">English</option>
                        <option value="te">తెలుగు</option>

                    </select>

                </div>

            </nav>


            {/* Application Routes */}

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/resources" element={<Resources />} />

                <Route path="/admin" element={<AdminLogin />} />

                <Route path="/register" element={<UserRegister />} />

                <Route path="/login" element={<UserLogin />} />

                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />

                <Route path="/favourites" element={<MyFavourites />} />

                <Route
                    path="/admin-dashboard"
                    element={<AdminDashboard />}
                />
                <Route
                  path="/admin/login"
                  element={<AdminLogin />}
                />
                <Route
                    path="/admin/login-history"
                    element={<LoginHistory />}
                />

                <Route
                    path="/add-resource"
                    element={<AddResource />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;