require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static client files
app.use(express.static(path.join(__dirname, "../client")));

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Routes
const adminRoutes = require("./routes/adminRoutes");
const programRoutes = require("./routes/programRoutes");
const trainerRoutes = require("./routes/trainerRoutes");
const pricingRoutes = require("./routes/pricingRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

app.use("/api/admin", adminRoutes);
app.use("/api/programs", programRoutes);
app.use("/api/trainers", trainerRoutes);
app.use("/api/pricing", pricingRoutes);
app.use("/api/upload", uploadRoutes);

// MongoDB connect
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/gymDB";
mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected to gymDB"))
    .catch(err => console.log("❌ MongoDB Error:", err));

// Fallback route — serve index.html for any unmatched GET (Express 5 compatible wildcard)
app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));