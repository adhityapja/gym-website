const express = require("express");
const router = express.Router();
const Admin = require("../models/admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");

const JWT_SECRET = process.env.JWT_SECRET || "gymSecretKey2024SuperStrong";

// Protected dashboard check
router.get("/dashboard", auth, (req, res) => {
    res.json({ msg: "Welcome Admin Dashboard", adminId: req.admin.id });
});

// POST /api/admin/login
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) return res.status(400).json({ msg: "Username and password required" });

        const admin = await Admin.findOne({ username });
        if (!admin) return res.status(400).json({ msg: "Invalid credentials" });

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

        const token = jwt.sign({ id: admin._id }, JWT_SECRET, { expiresIn: "1d" });

        res.json({ token, msg: "Login successful" });
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

module.exports = router;