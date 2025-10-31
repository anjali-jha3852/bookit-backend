const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  experience_id: { type: mongoose.Schema.Types.ObjectId, ref: "Experience" },
  slot_id: { type: mongoose.Schema.Types.ObjectId, ref: "Slot" },
  customer_name: String,
  customer_email: String,
  seats: Number,
  promo_code: String,
  discount: { type: Number, default: 0 },
  final_amount: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.models.Booking || mongoose.model("Booking", BookingSchema);

