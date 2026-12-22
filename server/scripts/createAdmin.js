const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const connectDB = require("../config/db");
const Admin = require("../models/Admin");

const createAdmin = async () => {
    try {
        await connectDB();

        // Check existing admin
        const existingAdmin = await Admin.findOne({
            email: "admin@gmail.com"
        });

        // If admin already exists, update password
        if (existingAdmin) {
            const hashedPassword = await bcrypt.hash("Admin@123", 10);

            existingAdmin.password = hashedPassword;
            await existingAdmin.save();

            console.log("Admin password updated successfully!");
            process.exit(0);
        }

        // Hash password
        const hashedPassword = await bcrypt.hash("Admin@123", 10);

        // Create admin
        const admin = await Admin.create({
            name: "Portal Admin",
            email: "admin@gmail.com",
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin Created Successfully!");
        console.log("Email:", admin.email);
        console.log("Password: Admin@123");

        process.exit(0);

    } catch (error) {
        console.log("Error:", error.message);
        process.exit(1);
    }
};

createAdmin();