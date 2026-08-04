const mongoose = require("mongoose");

const SavedTripSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    tripName: {
      type: String,
      required: [true, "Trip name is required"],
      trim: true,
    },
    destination: {
      type: String,
      required: [true, "Destination is required"],
      trim: true,
    },
    image: {
      type: String,
      default: "",
    },
    travelDate: {
      type: Date,
    },
    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

SavedTripSchema.index({ tripName: "text", destination: "text" });

module.exports = mongoose.model("SavedTrip", SavedTripSchema);
