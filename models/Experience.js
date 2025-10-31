const mongoose = require("mongoose");

const ExperienceSchema = new mongoose.Schema({
  title: String,
  description: String,
  price_cents: Number,
  capacity: Number,
}, { timestamps: true });

module.exports = mongoose.models.Experience || mongoose.model("Experience", ExperienceSchema);


