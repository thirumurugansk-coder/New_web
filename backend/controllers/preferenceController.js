const UserPreference = require("../models/UserPreference");

// @route  GET /api/preferences
const getPreferences = async (req, res, next) => {
  try {
    let prefs = await UserPreference.findOne({ userId: req.user._id });
    if (!prefs) {
      prefs = await UserPreference.create({ userId: req.user._id });
    }
    res.status(200).json({ success: true, preferences: prefs });
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/preferences
const createPreferences = async (req, res, next) => {
  try {
    const existing = await UserPreference.findOne({ userId: req.user._id });
    if (existing) {
      return res.status(400).json({ success: false, message: "Preferences already exist, use PUT to update" });
    }
    const { destinationType, budget, transport, foodPreference, adventureLevel } = req.body;
    const prefs = await UserPreference.create({
      userId: req.user._id,
      destinationType,
      budget,
      transport,
      foodPreference,
      adventureLevel,
    });
    res.status(201).json({ success: true, message: "Preferences saved", preferences: prefs });
  } catch (error) {
    next(error);
  }
};

// @route  PUT /api/preferences
const updatePreferences = async (req, res, next) => {
  try {
    const { destinationType, budget, transport, foodPreference, adventureLevel } = req.body;
    const prefs = await UserPreference.findOneAndUpdate(
      { userId: req.user._id },
      { destinationType, budget, transport, foodPreference, adventureLevel },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json({ success: true, message: "Preferences updated", preferences: prefs });
  } catch (error) {
    next(error);
  }
};

module.exports = { getPreferences, createPreferences, updatePreferences };
