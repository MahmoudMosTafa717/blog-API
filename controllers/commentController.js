const Comment = require("../models/Comment");

// POST /api/comments
exports.addComment = async (req, res) => {
  try {
    const { text, post } = req.body;
    if (!text || !post) {
      return res.status(400).json({
        success: false,
        message: "Text and post are required",
        data: {},
      });
    }

    const comment = await Comment.create({
      text,
      post,
      user: req.user._id,
    });

    return res
      .status(201)
      .json({ success: true, message: "Comment added", data: comment });
  } catch (error) {
    console.error("Add comment error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// PUT /api/comments/:id
exports.updateComment = async (req, res) => {
  try {
    const { text } = req.body;
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res
        .status(404)
        .json({ success: false, message: "Comment not found", data: {} });
    }

    if (
      !req.user.isAdmin &&
      comment.user.toString() !== req.user._id.toString()
    ) {
      return res
        .status(403)
        .json({ success: false, message: "Forbidden", data: {} });
    }

    if (text) comment.text = text;
    const updated = await comment.save();

    return res
      .status(200)
      .json({ success: true, message: "Comment updated", data: updated });
  } catch (error) {
    console.error("Update comment error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// DELETE /api/comments/:id
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res
        .status(404)
        .json({ success: false, message: "Comment not found", data: {} });
    }

    if (
      !req.user.isAdmin &&
      comment.user.toString() !== req.user._id.toString()
    ) {
      return res
        .status(403)
        .json({ success: false, message: "Forbidden", data: {} });
    }

    await comment.deleteOne();
    return res
      .status(200)
      .json({ success: true, message: "Comment deleted", data: {} });
  } catch (error) {
    console.error("Delete comment error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// GET /api/comments/post/:postId
exports.getCommentsForPost = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate("user", "username email")
      .sort({ createdAt: -1 });

    return res
      .status(200)
      .json({ success: true, message: "Comments fetched", data: comments });
  } catch (error) {
    console.error("Get comments error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};
