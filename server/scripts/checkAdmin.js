require("dotenv").config();

const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");
const Admin = require("../models/Admin");

const checkAdmin = async () => {
    try {
        await connectDB();

        const admin = await Admin.findOne({
            email: "admin@gmail.com"
        });

        if (!admin) {
            console.log("Admin not found!");
        } else {
            console.log("Admin found!");
            console.log("Email:", admin.email);
            console.log("Name:", admin.name);
            console.log("Role:", admin.role);

            const isMatch = await bcrypt.compare(
                "Admin@123",
                admin.password
            );

            console.log("Password Match:", isMatch);
        }

        process.exit(0);

    } catch (error) {
        console.log("Error:", error.message);
        process.exit(1);
    }
};

checkAdmin();