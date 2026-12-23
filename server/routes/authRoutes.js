const express = require("express");

const router = express.Router();

const { adminLogin } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const { getLoginHistory } = require("../controllers/loginHistoryController");

// Admin Login Route
router.post("/login", adminLogin);
router.get("/login-history", authMiddleware, getLoginHistory);

module.exports = router;