const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "gymSecretKey2024SuperStrong";

module.exports = function (req, res, next) {
    const authHeader = req.header("Authorization");

    if (!authHeader) {
        return res.status(401).json({ msg: "No token, access denied" });
    }

    // Support both "Bearer <token>" and raw token formats
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : authHeader;

    try {
        const verified = jwt.verify(token, JWT_SECRET);
        req.admin = verified;
        next();
    } catch (err) {
        res.status(401).json({ msg: "Invalid or expired token" });
    }
};