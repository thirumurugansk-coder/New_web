const mongoose = require("mongoose");

const UserPreferenceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    destinationType: {
      type: String,
      enum: ["Beach", "Mountain", "City", "Historical", "Countryside", "Wildlife", ""],
      default: "",
    },
    budget: {
      type: String,
      enum: ["Low", "Medium", "High", "Luxury", ""],
      default: "",
    },
    transport: {
      type: String,
      enum: ["Flight", "Train", "Bus", "Car", "Bike", ""],
      default: "",
    },
    foodPreference: {
      type: String,
      enum: ["Vegetarian", "Vegan", "Non-Vegetarian", "Local Cuisine", "No Preference"],
      default: "No Preference",
    },
    adventureLevel: {
      type: String,
      enum: ["Relaxed", "Moderate", "High", "Extreme"],
      default: "Moderate",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserPreference", UserPreferenceSchema);
