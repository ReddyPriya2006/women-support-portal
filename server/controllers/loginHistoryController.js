const LoginHistory = require("../models/LoginHistory");

const getLoginHistory = async (req, res) => {
    try {
        const entries = await LoginHistory.find()
            .sort({ loginAt: -1 })
            .limit(100)
            .select("name email role loginAt")
            .lean();

        res.status(200).json({
            success: true,
            entries
        });
    } catch (error) {
        console.error("Unable to load login history:", error.message);
        res.status(500).json({
            success: false,
            message: "Unable to load login history."
        });
    }
};

module.exports = { getLoginHistory };
