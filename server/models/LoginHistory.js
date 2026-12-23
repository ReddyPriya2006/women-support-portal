const mongoose = require("mongoose");

const loginHistorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    role: {
        type: String,
        enum: ["admin", "user"],
        required: true
    },
    loginAt: {
        type: Date,
        default: Date.now,
        index: true
    }
});

module.exports = mongoose.model("LoginHistory", loginHistorySchema);
