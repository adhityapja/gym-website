const mongoose = require("mongoose");

const pricingSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    period: { type: String, default: "month" },
    features: { type: [String], default: [] },
    isPopular: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Pricing", pricingSchema);
