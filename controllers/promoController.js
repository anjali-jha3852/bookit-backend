const Promo = require('../models/PromoCode');

async function validatePromo(req, res, next) {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).json({ error: 'Missing code' });

    const promo = await Promo.findOne({ code }).lean();
    if (!promo) return res.status(404).json({ valid: false, reason: 'not_found' });

    if (!promo.active) 
      return res.json({ valid: false, reason: 'inactive' });

    if (promo.expires_at && new Date(promo.expires_at) < new Date()) 
      return res.json({ valid: false, reason: 'expired' });

    if (promo.usage_limit && promo.used_count >= promo.usage_limit) 
      return res.json({ valid: false, reason: 'limit_reached' });

    res.json({
      valid: true,
      promo: {
        code: promo.code,
        percent_off: promo.percent_off,
        flat_cents: promo.flat_cents
      }
    });

  } catch (err) {
    next(err);
  }
}

module.exports = { validatePromo };
