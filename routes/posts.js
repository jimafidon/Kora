import express from "express";
import Post from "../models/Post.js";

const router = express.Router();

// GET /posts - show all posts
router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.render("index", { posts });
});

// POST /posts - create a post
router.post("/", async (req, res) => {
  const { content, author } = req.body;

  await Post.create({ content, author });
  res.redirect("/posts");
});

export default router;
