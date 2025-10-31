const Experience = require("../models/Experience");
const Slot = require("../models/Slot");

exports.listExperiences = async (req, res) => {
  try {
    const experiences = await Experience.find().sort({ createdAt: -1 }).lean();
    res.json({ experiences });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch experiences" });
  }
};

exports.getExperience = async (req, res) => {
  try {
    const id = req.params.id;

    const experience = await Experience.findById(id).lean();
    if (!experience) return res.status(404).json({ error: "Experience not found" });

    const slots = await Slot.find({ experience_id: id })
      .sort({ slot_time: 1 })
      .lean();

    res.json({
      experience,
      slots
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch experience details" });
  }
};


