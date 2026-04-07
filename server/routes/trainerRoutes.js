const express = require("express");
const router = express.Router();
const Trainer = require("../models/trainer");
const auth = require("../middleware/auth");

// GET all trainers (public)
router.get("/", async (req, res) => {
    try {
        const trainers = await Trainer.find().sort({ createdAt: -1 });
        res.json(trainers);
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

// POST add trainer (protected)
router.post("/", auth, async (req, res) => {
    try {
        const { name, specialization, image, experience, bio } = req.body;
        if (!name || !specialization) return res.status(400).json({ msg: "Name and specialization are required" });
        const trainer = new Trainer({ name, specialization, image, experience, bio });
        await trainer.save();
        res.status(201).json(trainer);
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

// PUT update trainer (protected)
router.put("/:id", auth, async (req, res) => {
    try {
        const updated = await Trainer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ msg: "Trainer not found" });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

// DELETE trainer (protected)
router.delete("/:id", auth, async (req, res) => {
    try {
        const deleted = await Trainer.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ msg: "Trainer not found" });
        res.json({ msg: "Trainer deleted" });
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

module.exports = router;
