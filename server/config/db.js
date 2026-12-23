const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "..", ".env") });

const mongoose = require("mongoose");

const connectDB = async () => {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
        throw new Error("MONGO_URI is missing. Set it in server/.env.");
    }

    if (!/^mongodb(?:\+srv)?:\/\//i.test(mongoUri)) {
        throw new Error("MONGO_URI must start with mongodb:// or mongodb+srv://.");
    }

    await mongoose.connect(mongoUri);
    console.log("MongoDB Connected Successfully!");
};

module.exports = connectDB;