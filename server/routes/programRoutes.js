const express = require("express");
const router = express.Router();
const Program = require("../models/program");
const auth = require("../middleware/auth");

// GET all programs (public)
router.get("/", async (req, res) => {
    try {
        const programs = await Program.find().sort({ createdAt: -1 });
        res.json(programs);
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

// POST add program (protected)
router.post("/", auth, async (req, res) => {
    try {
        const { title, description, image, duration, level } = req.body;
        if (!title || !description) return res.status(400).json({ msg: "Title and description are required" });
        const program = new Program({ title, description, image, duration, level });
        await program.save();
        res.status(201).json(program);
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

// PUT update program (protected)
router.put("/:id", auth, async (req, res) => {
    try {
        const updated = await Program.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ msg: "Program not found" });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

// DELETE program (protected)
router.delete("/:id", auth, async (req, res) => {
    try {
        const deleted = await Program.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ msg: "Program not found" });
        res.json({ msg: "Program deleted" });
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});

module.exports = router;
