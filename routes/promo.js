const express = require("express");
const router = express.Router();
const Promo = require("../models/PromoCode");

router.post("/validate", async (req, res) => {
  try {
    const { code } = req.body;

    const promo = await Promo.findOne({ code });

    if (!promo) {
      return res.json({ valid: false, message: "Invalid promo" });
    }

    if (!promo.active || (promo.expires_at && promo.expires_at < new Date())) {
      return res.json({ valid: false, message: "Promo expired or inactive" });
    }

    return res.json({
      valid: true,
      promo: {
        percent_off: promo.percent_off,
        flat_cents: promo.flat_cents
      }
    });
  } catch (err) {
    return res.json({ valid: false, message: "Error validating promo" });
  }
});

module.exports = router;


