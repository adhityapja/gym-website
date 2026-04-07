const mongoose = require("mongoose");

const trainerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    specialization: { type: String, required: true },
    image: { type: String, default: "" },
    experience: { type: String, default: "" },
    bio: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model("Trainer", trainerSchema);
