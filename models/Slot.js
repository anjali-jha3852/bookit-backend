const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema({
  experience_id: { type: mongoose.Schema.Types.ObjectId, ref: "Experience", required: true },
  slot_time: { type: Date, required: true },
  capacity: { type: Number, default: 10 },
  booked_seats: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model("Slot", slotSchema);

