const bcrypt = require("bcryptjs");
const User = require("../models/User");
const SavedTrip = require("../models/SavedTrip");
const UserPreference = require("../models/UserPreference");

// @route  GET /api/users/:id
const getUser = async (req, res, next) => {
  try {
    if (req.params.id !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not authorized to view this profile" });
    }
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    res.status(200).json({ success: true, user: user.toSafeObject() });
  } catch (error) {
    next(error);
  }
};

// @route  PUT /api/users/:id
const updateUser = async (req, res, next) => {
  try {
    if (req.params.id !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not authorized to update this profile" });
    }

    const { name, phone, bio, country, profileImage, currentPassword, newPassword } = req.body;
    const user = await User.findById(req.params.id).select("+password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (bio !== undefined) user.bio = bio;
    if (country !== undefined) user.country = country;
    if (profileImage !== undefined) user.profileImage = profileImage;

    // Password update flow
    if (newPassword) {
      if (user.password) {
        if (!currentPassword || !(await user.matchPassword(currentPassword))) {
          return res.status(400).json({ success: false, message: "Current password is incorrect" });
        }
      }
      const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
      if (!regex.test(newPassword)) {
        return res.status(400).json({
          success: false,
          message: "New password must be at least 8 characters and include uppercase, lowercase, and a number",
        });
      }
      user.password = newPassword;
    }

    await user.save();
    res.status(200).json({ success: true, message: "Profile updated successfully", user: user.toSafeObject() });
  } catch (error) {
    next(error);
  }
};

// @route  DELETE /api/users/:id
const deleteUser = async (req, res, next) => {
  try {
    if (req.params.id !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not authorized to delete this account" });
    }

    await SavedTrip.deleteMany({ userId: req.params.id });
    await UserPreference.deleteMany({ userId: req.params.id });
    await User.findByIdAndDelete(req.params.id);

    res.clearCookie("token");
    res.status(200).json({ success: true, message: "Account deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUser, updateUser, deleteUser };
