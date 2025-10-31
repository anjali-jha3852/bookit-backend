const Slot = require("../models/Slot");

exports.createSlot = async (req, res) => {
  try {
    const { experience_id, slot_time, capacity } = req.body;

    const slot = await Slot.create({
      experience_id,
      slot_time,
      capacity,
      booked_seats: 0
    });

    res.json({ message: "Slot created successfully ✅", slot });
  } catch (err) {
    res.status(500).json({ error: "Failed to create slot" });
  }
};

exports.listSlots = async (req, res) => {
  try {
    const { experience_id } = req.params;
    const slots = await Slot.find({ experience_id }).sort({ slot_time: 1 });

    res.json({ slots });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch slots" });
  }
};
