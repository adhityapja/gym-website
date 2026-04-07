const express = require("express");
const router = express.Router();
const Pricing = require("../models/pricing");
const auth = require("../middleware/auth");

// GET all pricing plans (public)
router.get("/", async (req, res) => {
    try {
        const plans = await Pricing.find().sort({ price: 1 });
        res.json(plans);
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

// POST add plan (protected)
router.post("/", auth, async (req, res) => {
    try {
        const { name, price, period, features, isPopular } = req.body;
        if (!name || price === undefined) return res.status(400).json({ msg: "Name and price are required" });
        const plan = new Pricing({ name, price, period, features, isPopular });
        await plan.save();
        res.status(201).json(plan);
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

// PUT update plan (protected)
router.put("/:id", auth, async (req, res) => {
    try {
        const updated = await Pricing.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ msg: "Pricing plan not found" });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

// DELETE plan (protected)
router.delete("/:id", auth, async (req, res) => {
    try {
        const deleted = await Pricing.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ msg: "Pricing plan not found" });
        res.json({ msg: "Pricing plan deleted" });
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

module.exports = router;
