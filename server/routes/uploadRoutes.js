const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const auth = require("../middleware/auth");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Setup Cloudinary storage for Multer
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "gymforce_uploads",
        allowed_formats: ["jpg", "png", "jpeg", "webp", "avif"]
    }
});

const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } }); // 5MB limit

// POST /api/upload  — protected, admin only
router.post("/", auth, upload.single("image"), (req, res) => {
    if (!req.file) return res.status(400).json({ msg: "No file uploaded." });
    // req.file.path contains the public URL from Cloudinary
    const url = req.file.path;
    res.json({ url });
});

module.exports = router;
