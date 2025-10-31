require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db");

const experiencesRouter = require("./routes/experiences");
const bookingsRouter = require("./routes/bookings");
const promoRouter = require("./routes/promo");
const slotsRouter = require("./routes/slots");

const app = express();
const PORT = process.env.PORT || 4000;

// ✅ Middleware
app.use(cors());
app.use(bodyParser.json());

// ✅ Health Check
app.get("/test", (req, res) => {
  res.json({ message: "Backend working ✅" });
});

// ✅ Main API Routes
app.use("/experiences", experiencesRouter);
app.use("/bookings", bookingsRouter);
app.use("/promo", promoRouter);
app.use("/slots", slotsRouter);

// ✅ Root
app.get("/", (req, res) => {
  res.json({ ok: true, message: "BookIt API Running ✅" });
});

// ✅ Error Handler
app.use((err, req, res, next) => {
  console.error("🔥 Error:", err);
  res
    .status(err.status || 500)
    .json({ error: err.message || "Internal Server Error" });
});

// ✅ Start Server
db.connect()
  .then(() => app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`)))
  .catch((err) => {
    console.error("❌ DB connection failed:", err);
    process.exit(1);
  });
