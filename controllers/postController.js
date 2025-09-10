const Post = require("../models/Post");

// POST /api/posts
exports.createPost = async (req, res) => {
  try {
    const { title, content, category } = req.body;

    if (!title || !content || !category) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Title, content, and category are required",
          data: {},
        });
    }

    const post = await Post.create({
      title,
      content,
      category,
      user: req.user._id,
    });

    return res
      .status(201)
      .json({ success: true, message: "Post created", data: post });
  } catch (error) {
    console.error("Create post error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// PUT /api/posts/:id
exports.updatePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const { title, content, category } = req.body;

    const post = await Post.findById(postId);
    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found", data: {} });
    }

    if (!req.user.isAdmin && post.user.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ success: false, message: "Forbidden", data: {} });
    }

    if (title) post.title = title;
    if (content) post.content = content;
    if (category) post.category = category;

    const updated = await post.save();
    return res
      .status(200)
      .json({ success: true, message: "Post updated", data: updated });
  } catch (error) {
    console.error("Update post error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// DELETE /api/posts/:id
exports.deletePost = async (req, res) => {
  try {
    const postId = req.params.id;

    const post = await Post.findById(postId);
    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found", data: {} });
    }

    if (!req.user.isAdmin && post.user.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ success: false, message: "Forbidden", data: {} });
    }

    await post.deleteOne();

    return res
      .status(200)
      .json({ success: true, message: "Post deleted", data: {} });
  } catch (error) {
    console.error("Delete post error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// GET /api/posts
exports.getAllPosts = async (req, res) => {
  try {
    const { category, search } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (search) filter.title = { $regex: search, $options: "i" };

    const posts = await Post.find(filter)
      .populate("user", "username email")
      .populate("category", "name")
      .sort({ createdAt: -1 });

    return res
      .status(200)
      .json({ success: true, message: "Posts fetched", data: posts });
  } catch (error) {
    console.error("Get posts error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};

// GET /api/posts/:id
exports.getSinglePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("user", "username email")
      .populate("category", "name");

    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found", data: {} });
    }

    return res
      .status(200)
      .json({ success: true, message: "Post fetched", data: post });
  } catch (error) {
    console.error("Get single post error:", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Server error", data: {} });
  }
};
