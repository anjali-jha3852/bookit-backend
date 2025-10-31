const express = require("express");
const router = express.Router();
const { listExperiences, getExperience } = require("../controllers/experiencesController");

router.get("/", listExperiences);
router.get("/:id", getExperience);

module.exports = router;

