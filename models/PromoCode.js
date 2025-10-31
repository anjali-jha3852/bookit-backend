const mongoose = require("mongoose");

const promoSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    
    // percent discount (ex: 10 means 10%)
    percent_off: { type: Number, default: null },

    // flat discount (ex: 100 means ₹100 off)
    flat_cents: { type: Number, default: null },

    active: { type: Boolean, default: true },

    usage_limit: { type: Number, default: 100 },
    used_count: { type: Number, default: 0 },

    expiresAt: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.models.Promo || mongoose.model("Promo", promoSchema);

