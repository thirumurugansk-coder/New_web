const SavedTrip = require("../models/SavedTrip");

// @route  GET /api/saved-trips?search=goa
const getSavedTrips = async (req, res, next) => {
  try {
    const { search } = req.query;
    const query = { userId: req.user._id };

    if (search) {
      query.$or = [
        { tripName: { $regex: search, $options: "i" } },
        { destination: { $regex: search, $options: "i" } },
      ];
    }

    const trips = await SavedTrip.find(query).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: trips.length, trips });
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/saved-trips
const createSavedTrip = async (req, res, next) => {
  try {
    const { tripName, destination, image, travelDate, notes } = req.body;

    if (!tripName || !destination) {
      return res.status(400).json({ success: false, message: "Trip name and destination are required" });
    }

    const trip = await SavedTrip.create({
      userId: req.user._id,
      tripName,
      destination,
      image,
      travelDate,
      notes,
    });

    res.status(201).json({ success: true, message: "Trip saved", trip });
  } catch (error) {
    next(error);
  }
};

// @route  DELETE /api/saved-trips/:id
const deleteSavedTrip = async (req, res, next) => {
  try {
    const trip = await SavedTrip.findById(req.params.id);
    if (!trip) return res.status(404).json({ success: false, message: "Trip not found" });

    if (String(trip.userId) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not authorized to delete this trip" });
    }

    await trip.deleteOne();
    res.status(200).json({ success: true, message: "Trip deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSavedTrips, createSavedTrip, deleteSavedTrip };
