const Experience = require("../models/Experience");
const Slot = require("../models/Slot");
const Booking = require("../models/Booking");
const Promo = require("../models/PromoCode");

exports.createBooking = async (req, res) => {
  try {
    console.log("📩 Incoming Booking Request:", req.body);

    const { 
      experience_id, 
      slot_id, 
      customer_name, 
      customer_email, 
      seats, 
      promo_code 
    } = req.body;

    if (!experience_id || !slot_id || !customer_name || !customer_email || !seats) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const experience = await Experience.findById(experience_id);
    if (!experience) return res.status(404).json({ error: "Experience not found" });

    const slot = await Slot.findById(slot_id);
    if (!slot) return res.status(404).json({ error: "Slot not found" });

    if (slot.experience_id.toString() !== experience_id) {
      return res.status(400).json({ error: "Slot does not belong to this experience" });
    }

    if ((slot.booked_seats || 0) + seats > slot.capacity) {
      return res.status(400).json({ error: "Not enough seats available" });
    }

    const price = experience.price_cents || experience.price || 0;
    let final_amount = price * seats;
    let discount = 0;

    if (promo_code) {
      const promo = await Promo.findOne({ code: promo_code, active: true });

      if (!promo) return res.status(400).json({ error: "Invalid promo code" });
      if (promo.expiresAt && promo.expiresAt < new Date()) {
        return res.status(400).json({ error: "Promo expired" });
      }
      if (promo.used_count >= promo.usage_limit) {
        return res.status(400).json({ error: "Promo usage limit reached" });
      }

      if (promo.percent_off) {
        discount = Math.round((final_amount * promo.percent_off) / 100);
      } else if (promo.flat_cents) {
        discount = promo.flat_cents;
      }

      final_amount -= discount;
      await Promo.findByIdAndUpdate(promo._id, { $inc: { used_count: 1 } });
    }

    const booking = await Booking.create({
      experience_id,
      slot_id,
      customer_name,
      customer_email,
      seats,
      promo_code,
      discount,
      final_amount,
    });

    slot.booked_seats += seats;
    await slot.save();

    console.log("🎉 Booking successful");
    res.status(201).json({ message: "Booking successful", booking });

  } catch (error) {
    console.error("🔥 Booking Error:", error);
    res.status(500).json({ error: "Booking failed", details: error.message });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .sort({ createdAt: -1 })
      .populate("experience_id")
      .populate("slot_id"); // ✅ Added slot populate

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
};

exports.getBookingsByEmail = async (req, res) => {
  try {
    const bookings = await Booking.find({ customer_email: req.params.email })
      .sort({ createdAt: -1 })
      .populate("experience_id")
      .populate("slot_id"); // ✅ Added slot populate

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
};


