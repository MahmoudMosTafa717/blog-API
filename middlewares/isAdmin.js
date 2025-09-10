const isAdmin = (req, res, next) => {
  try {
    if (req.user && req.user.isAdmin) {
      return next();
    }
    return res.status(403).json({
      success: false,
      message: "Admin access required",
      data: {},
    });
  } catch (error) {
    console.error("isAdmin error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error",
      data: {},
    });
  }
};

module.exports = isAdmin;
