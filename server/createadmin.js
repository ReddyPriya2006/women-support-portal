const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("./models/Admin");
require("dotenv").config();

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const email = "admin@gmail.com";
        const password = "Admin@123";

        const existingAdmin = await Admin.findOne({ email });

        if (existingAdmin) {
    existingAdmin.password = await bcrypt.hash(password, 10);
    await existingAdmin.save();

    console.log("Admin password updated successfully");
    return;
}

        const hashedPassword = await bcrypt.hash(password, 10);

        await Admin.create({
            name: "Admin",
            email,
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin created successfully");
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();