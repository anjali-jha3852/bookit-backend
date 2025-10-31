const express = require("express");
const router = express.Router();
const Slot = require("../models/Slot");

router.post("/create", require("../controllers/slotController").createSlot);

router.get("/experience/:id", async (req, res) => {
  try {
    const slots = await Slot.find({ experience_id: req.params.id });

    return res.json({ slots }); // ✅ always return array
  } catch (err) {
    console.error("Fetch Slots Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;



