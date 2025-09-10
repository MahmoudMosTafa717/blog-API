const express = require("express");
const {
  addComment,
  updateComment,
  deleteComment,
  getCommentsForPost,
} = require("../controllers/commentController");
const auth = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/post/:postId", getCommentsForPost);
router.post("/", auth, addComment);
router.put("/:id", auth, updateComment);
router.delete("/:id", auth, deleteComment);

module.exports = router;
