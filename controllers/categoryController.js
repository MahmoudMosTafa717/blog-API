const Category = require("../models/Category");

// POST /api/categories
exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name?.trim()) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Category name is required",
          data: {},
        });
    }
    const exists = await Category.findOne({ name: name.trim() });
    if (exists) {
      return res
        .status(400)
        .json({ success: false, message: "Category already exists", data: {} });
    }
    const category = await Category.create({ name: name.trim() });
    return res
      .status(201)
      .json({ success: true, message: "Category created", data: category });
  } catch (error) {
    console.error("Create category error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// PUT /api/categories/:id
exports.updateCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const updated = await Category.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );
    if (!updated) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found", data: {} });
    }
    return res
      .status(200)
      .json({ success: true, message: "Category updated", data: updated });
  } catch (error) {
    console.error("Update category error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// DELETE /api/categories/:id
exports.deleteCategory = async (req, res) => {
  try {
    const deleted = await Category.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found", data: {} });
    }
    return res
      .status(200)
      .json({ success: true, message: "Category deleted", data: {} });
  } catch (error) {
    console.error("Delete category error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// GET /api/categories
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    return res
      .status(200)
      .json({ success: true, message: "Categories fetched", data: categories });
  } catch (error) {
    console.error("Get categories error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};
