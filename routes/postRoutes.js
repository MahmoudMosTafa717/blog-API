const express = require("express");
const {
  createPost,
  updatePost,
  deletePost,
  getAllPosts,
  getSinglePost,
} = require("../controllers/postController");
const auth = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", getAllPosts);
router.get("/:id", getSinglePost);
router.post("/", auth, createPost);
router.put("/:id", auth, updatePost);
router.delete("/:id", auth, deletePost);

module.exports = router;
