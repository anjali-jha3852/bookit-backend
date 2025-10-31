// scripts/seed.js
require('dotenv').config();
const db = require('../db');
const Experience = require('../models/Experience');
const Slot = require('../models/Slot');
const Promo = require('../models/PromoCode');

async function seed() {
  await db.connect();

  const exp1 = await Experience.findOneAndUpdate(
    { title: 'Sunset Kayak' },
    { title: 'Sunset Kayak', description: 'Relaxing kayak trip at sunset', price_cents: 2500, duration_minutes: 90, capacity: 6 },
    { upsert: true, new: true }
  );

  const exp2 = await Experience.findOneAndUpdate(
    { title: 'City Food Walk' },
    { title: 'City Food Walk', description: 'Taste local street foods', price_cents: 1500, duration_minutes: 120, capacity: 15 },
    { upsert: true, new: true }
  );

  // create slot if not exists (simple upsert by experience & slot_time)
  await Slot.findOneAndUpdate(
    { experience: exp1._id, slot_time: { $exists: true } },
    { $setOnInsert: { experience: exp1._id, slot_time: new Date(Date.now() + 2*24*3600*1000), available_spots: 6 } },
    { upsert: true }
  );
  await Slot.findOneAndUpdate(
    { experience: exp2._id, slot_time: { $exists: true } },
    { $setOnInsert: { experience: exp2._id, slot_time: new Date(Date.now() + 1*24*3600*1000), available_spots: 15 } },
    { upsert: true }
  );

  await Promo.findOneAndUpdate({ code: 'SAVE10' }, { code: 'SAVE10', percent_off: 10, active: true, usage_limit: 100 }, { upsert: true });
  await Promo.findOneAndUpdate({ code: 'FLAT100' }, { code: 'FLAT100', flat_cents: 100, active: true, usage_limit: 50 }, { upsert: true });

  console.log('Seed complete');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
