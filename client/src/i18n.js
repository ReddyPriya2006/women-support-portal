import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
    en: {
        translation: {
            // Navbar
            home: "Home",
            resources: "Resources",
            adminLogin: "Admin Login",
            register: "Register",
            userLogin: "User Login",
            favourites: "My Favourites",
            logout: "Logout",
            language: "Language",

            // Home Page
            welcome: "Empowering Women, Building a Better Tomorrow",
            tagline: "TOGETHER FOR A STRONGER FUTURE",
            description: "Your one-stop platform for women's rights, government schemes, trusted helplines and support organizations.",
            exploreResources: "Explore Resources →",

            // Resources Page
            resourcesTitle: "Women's Support Resources",
            resourcesDescription: "Find useful information, support and services for women.",
            searchPlaceholder: "Search resources...",
            selectCategory: "Select Category",
            all: "All",
            womensRights: "Women's Rights",
            governmentSchemes: "Government Schemes",
            helplines: "Helplines",
            supportOrganizations: "Support Organizations",
            loading: "Loading resources...",
            noResources: "No resources found.",
            category: "Category",
            contact: "Contact",
            visitWebsite: "Visit Website",
            removeFavourite: "❤️ Remove Favourite",
            addFavourite: "♡ Add Favourite",
            loginToFavourite: "Please login to add favourites!",
            somethingWrong: "Something went wrong!",

            // User Login Page
            userLoginTitle: "User Login",
            enterEmail: "Enter Your Email",
            enterPassword: "Enter Your Password",
            forgotPassword: "Forgot Password?",
            login: "Login",
            loginSuccess: "Login successful!",
            loginError: "Invalid email or password.",
            loginFailed: "Login failed. Please try again.",

            // User Registration Page
            registrationTitle: "User Registration",
            enterName: "Enter Your Name",
            registerSuccess: "Registration successful!",
            registerError: "Registration failed. Please check your details.",
            registerFailed: "Registration failed. Please try again.",

            // Admin Login Page
            adminLoginTitle: "Admin Login",
            enterAdminEmail: "Enter Admin Email",
            enterAdminPassword: "Enter Admin Password",
            adminLoginError: "Invalid admin email or password.",
            adminLoginFailed: "Admin login failed. Please try again.",

            // My Favourites Page
            favouritesTitle: "My Favourite Resources",
            loadingFavourites: "Loading favourites...",
            noFavourites: "No favourite resources added yet.",
            loginToViewFavourites: "Please login to view your favourites.",
            favouriteRemoved: "Favourite removed successfully!",

            // Admin Dashboard
            adminDashboardTitle: "Admin Dashboard",
            manageResources: "Manage Resources",
            addNewResource: "Add New Resource",
            totalResources: "Total Resources",
            editResource: "Edit Resource",
            title: "Title",
            resourceDescriptionLabel: "Description",
            contactNumber: "Contact Number",
            websiteLink: "Website Link",
            updateResource: "Update Resource",
            cancel: "Cancel",
            edit: "Edit",
            delete: "Delete",
            confirmDeleteResource: "Are you sure you want to delete this resource?",
            resourceUpdated: "Resource updated successfully!",
            resourceDeleted: "Resource deleted successfully!",
            updateFailed: "Update failed. Please try again.",
            deleteFailed: "Delete failed. Please try again.",
            loginHistoryTitle: "Login History",
            loginHistoryDescription: "Recent successful sign-ins across user and admin accounts (up to 100 entries).",
            loginHistoryLoading: "Loading login history...",
            loginHistoryError: "Unable to load login history.",
            loginHistoryUnauthorized: "Admin login is required to view login history.",
            noLoginHistory: "No sign-ins have been recorded yet.",
            loginHistoryName: "Name",
            loginHistoryEmail: "Email",
            loginHistoryRole: "Account type",
            loginHistoryDate: "Date and time"
        }
    },

    te: {
        translation: {
            // Navbar
            home: "హోమ్",
            resources: "వనరులు",
            adminLogin: "అడ్మిన్ లాగిన్",
            register: "నమోదు",
            userLogin: "యూజర్ లాగిన్",
            favourites: "నా ఇష్టమైనవి",
            logout: "లాగ్అవుట్",
            language: "భాష",

            // Home Page
            welcome: "మహిళలకు సాధికారత, మెరుగైన రేపటి నిర్మాణం",
            tagline: "బలమైన భవిష్యత్తు కోసం మనమందరం కలిసి",
            description: "మహిళల హక్కులు, ప్రభుత్వ పథకాలు, నమ్మకమైన హెల్ప్‌లైన్‌లు మరియు సహాయక సంస్థల సమాచారం ఒకే చోట.",
            exploreResources: "వనరులను చూడండి →",

            // Resources Page
            resourcesTitle: "మహిళల సహాయ వనరులు",
            resourcesDescription: "మహిళలకు ఉపయోగపడే సమాచారం, సహాయం మరియు సేవలను కనుగొనండి.",
            searchPlaceholder: "వనరుల కోసం వెతకండి...",
            selectCategory: "వర్గాన్ని ఎంచుకోండి",
            all: "అన్నీ",
            womensRights: "మహిళల హక్కులు",
            governmentSchemes: "ప్రభుత్వ పథకాలు",
            helplines: "హెల్ప్‌లైన్‌లు",
            supportOrganizations: "సహాయక సంస్థలు",
            loading: "వనరులు లోడ్ అవుతున్నాయి...",
            noResources: "ఎటువంటి వనరులు కనుగొనబడలేదు.",
            category: "వర్గం",
            contact: "సంప్రదింపు",
            visitWebsite: "వెబ్‌సైట్‌ను సందర్శించండి",
            removeFavourite: "❤️ ఇష్టమైన వాటి నుండి తొలగించండి",
            addFavourite: "♡ ఇష్టమైన వాటిలో చేర్చండి",
            loginToFavourite: "ఇష్టమైన వాటిలో చేర్చడానికి ముందుగా లాగిన్ అవ్వండి!",
            somethingWrong: "ఏదో సమస్య ఏర్పడింది!",

            // User Login Page
            userLoginTitle: "యూజర్ లాగిన్",
            enterEmail: "మీ ఇమెయిల్ నమోదు చేయండి",
            enterPassword: "మీ పాస్‌వర్డ్ నమోదు చేయండి",
            forgotPassword: "పాస్‌వర్డ్ మర్చిపోయారా?",
            login: "లాగిన్",
            loginSuccess: "లాగిన్ విజయవంతమైంది!",
            loginError: "ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పుగా ఉంది.",
            loginFailed: "లాగిన్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.",

            // User Registration Page
            registrationTitle: "యూజర్ నమోదు",
            enterName: "మీ పేరు నమోదు చేయండి",
            registerSuccess: "నమోదు విజయవంతమైంది!",
            registerError: "నమోదు కాలేదు. దయచేసి వివరాలను తనిఖీ చేయండి.",
            registerFailed: "నమోదు కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.",

            // Admin Login Page
            adminLoginTitle: "అడ్మిన్ లాగిన్",
            enterAdminEmail: "అడ్మిన్ ఇమెయిల్ నమోదు చేయండి",
            enterAdminPassword: "అడ్మిన్ పాస్‌వర్డ్ నమోదు చేయండి",
            adminLoginError: "అడ్మిన్ ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పు.",
            adminLoginFailed: "అడ్మిన్ లాగిన్ కాలేదు. మళ్లీ ప్రయత్నించండి.",

            // My Favourites Page
            favouritesTitle: "నా ఇష్టమైన వనరులు",
            loadingFavourites: "ఇష్టమైన వనరులు లోడ్ అవుతున్నాయి...",
            noFavourites: "ఇంకా ఇష్టమైన వనరులు జోడించబడలేదు.",
            loginToViewFavourites: "మీ ఇష్టమైన వనరులను చూడటానికి దయచేసి లాగిన్ అవ్వండి.",
            favouriteRemoved: "ఇష్టమైన వనరుల నుండి విజయవంతంగా తొలగించబడింది!",

            // Admin Dashboard
            adminDashboardTitle: "అడ్మిన్ డ్యాష్‌బోర్డ్",
            manageResources: "వనరులను నిర్వహించండి",
            addNewResource: "కొత్త వనరును జోడించండి",
            totalResources: "మొత్తం వనరులు",
            editResource: "వనరును సవరించండి",
            loginHistoryTitle: "లాగిన్ చరిత్ర",
            loginHistoryDescription: "వినియోగదారు మరియు అడ్మిన్ ఖాతాల ఇటీవలి విజయవంతమైన లాగిన్‌లు (గరిష్ఠంగా 100).",
            loginHistoryLoading: "లాగిన్ చరిత్ర లోడ్ అవుతోంది...",
            loginHistoryError: "లాగిన్ చరిత్రను లోడ్ చేయలేకపోయాము.",
            loginHistoryUnauthorized: "లాగిన్ చరిత్రను చూడటానికి అడ్మిన్ లాగిన్ అవసరం.",
            noLoginHistory: "ఇంకా లాగిన్‌లు నమోదు కాలేదు.",
            loginHistoryName: "పేరు",
            loginHistoryEmail: "ఇమెయిల్",
            loginHistoryRole: "ఖాతా రకం",
            loginHistoryDate: "తేదీ మరియు సమయం",
            title: "శీర్షిక",
            resourceDescriptionLabel: "వివరణ",
            contactNumber: "సంప్రదింపు నంబర్",
            websiteLink: "వెబ్‌సైట్ లింక్",
            updateResource: "వనరును అప్‌డేట్ చేయండి",
            cancel: "రద్దు చేయండి",
            edit: "సవరించండి",
            delete: "తొలగించండి",
            confirmDeleteResource: "మీరు ఖచ్చితంగా ఈ వనరును తొలగించాలనుకుంటున్నారా?",
            resourceUpdated: "వనరు విజయవంతంగా అప్‌డేట్ చేయబడింది!",
            resourceDeleted: "వనరు విజయవంతంగా తొలగించబడింది!",
            updateFailed: "అప్‌డేట్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.",
            deleteFailed: "తొలగించడం సాధ్యం కాలేదు. మళ్లీ ప్రయత్నించండి."
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: localStorage.getItem("language") || "en",
        fallbackLng: "en",
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;