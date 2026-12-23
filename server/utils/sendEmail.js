const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendOTPEmail = async (email, otp) => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        const error = new Error("Email SMTP credentials are not configured.");
        error.code = "EMAIL_CONFIG_MISSING";
        throw error;
    }

    const info = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "SHEConnect - Password Reset OTP",
        html: `
            <h2>SHEConnect Password Reset</h2>
            <p>Your OTP for resetting your password is:</p>
            <h1>${otp}</h1>
            <p>This OTP is valid for 5 minutes.</p>
            <p>Please do not share this OTP with anyone.</p>
        `
    });

    if (!info.accepted || info.accepted.length === 0) {
        const error = new Error("SMTP did not accept the OTP recipient.");
        error.code = "EMAIL_RECIPIENT_REJECTED";
        throw error;
    }
};

module.exports = sendOTPEmail;