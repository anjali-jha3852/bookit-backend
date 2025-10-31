const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/bookingsController");

router.post("/", ctrl.createBooking);
router.get("/user/:email", ctrl.getBookingsByEmail);
router.get("/", ctrl.getAllBookings);

module.exports = router;




