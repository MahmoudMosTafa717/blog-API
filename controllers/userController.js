const bcrypt = require("bcryptjs");
const User = require("../models/User");

// GET /api/users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error) {
    console.error("Get users error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// GET /api/users/:id
exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found", data: {} });
    }
    return res
      .status(200)
      .json({ success: true, message: "User fetched", data: user });
  } catch (error) {
    console.error("Get user error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// PUT /api/users/:id
exports.updateUser = async (req, res) => {
  try {
    const { username, email, password, isAdmin } = req.body;
    const userId = req.params.id;

    if (!req.user.isAdmin && req.user._id.toString() !== userId) {
      return res
        .status(403)
        .json({ success: false, message: "Forbidden", data: {} });
    }

    const updateData = {};
    if (username) updateData.username = username;
    if (email) updateData.email = email;
    if (typeof isAdmin !== "undefined") {
      if (!req.user.isAdmin) {
        return res.status(403).json({
          success: false,
          message: "Only admin can set isAdmin",
          data: {},
        });
      }
      updateData.isAdmin = Boolean(isAdmin);
    }
    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    const updated = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
    }).select("-password");

    if (!updated) {
      return res
        .status(404)
        .json({ success: false, message: "User not found", data: {} });
    }

    return res
      .status(200)
      .json({ success: true, message: "User updated", data: updated });
  } catch (error) {
    console.error("Update user error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// DELETE /api/users/:id
exports.deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!req.user.isAdmin && req.user._id.toString() !== userId) {
      return res
        .status(403)
        .json({ success: false, message: "Forbidden", data: {} });
    }

    const deleted = await User.findByIdAndDelete(userId);
    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "User not found", data: {} });
    }
    return res
      .status(200)
      .json({ success: true, message: "User deleted", data: {} });
  } catch (error) {
    console.error("Delete user error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};
