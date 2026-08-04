const express = require("express");
const router = express.Router();
const { getSavedTrips, createSavedTrip, deleteSavedTrip } = require("../controllers/tripController");
const { protect } = require("../middleware/auth");

router.use(protect);
router.get("/", getSavedTrips);
router.post("/", createSavedTrip);
router.delete("/:id", deleteSavedTrip);

module.exports = router;
