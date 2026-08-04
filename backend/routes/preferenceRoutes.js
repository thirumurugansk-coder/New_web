const express = require("express");
const router = express.Router();
const { getPreferences, createPreferences, updatePreferences } = require("../controllers/preferenceController");
const { protect } = require("../middleware/auth");

router.use(protect);
router.get("/", getPreferences);
router.post("/", createPreferences);
router.put("/", updatePreferences);

module.exports = router;
