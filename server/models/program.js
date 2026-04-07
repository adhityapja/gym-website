const mongoose = require("mongoose");

const programSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, default: "" },
    duration: { type: String, default: "" },
    level: { type: String, default: "Beginner" }
}, { timestamps: true });

module.exports = mongoose.model("Program", programSchema);
