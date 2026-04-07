require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("./models/admin");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/gymDB";

mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => { console.log("❌ Error:", err); process.exit(1); });

async function createAdmin() {
    try {
        const existing = await Admin.findOne({ username: "admin" });
        if (existing) {
            console.log("⚠️  Admin already exists! Delete it from the DB first if you want to recreate.");
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash("admin123", 12);
        const admin = new Admin({ username: "admin", password: hashedPassword });
        await admin.save();
        console.log("✅ Admin created successfully!");
        console.log("   Username: admin");
        console.log("   Password: admin123");
        process.exit(0);
    } catch (err) {
        console.log("❌ Error creating admin:", err.message);
        process.exit(1);
    }
}

createAdmin();