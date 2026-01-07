import express from "express";
import { v4 as uuid } from "uuid";

const router = express.Router();

// Fake database
let posts = [
  {
    id: uuid(),
    username: "jennifer",
    content: "Hello world! This is my first post 🚀",
  },
];

// INDEX
router.get("/", (req, res) => {
  res.render("index.ejs", { posts });
});

// NEW
router.get("/new", (req, res) => {
  res.render("new");
});

// CREATE
router.post("/", (req, res) => {
  const { username, content } = req.body;
  posts.push({ id: uuid(), username, content });
  res.redirect("/posts");
});

// EDIT
router.get("/:id/edit", (req, res) => {
  const { id } = req.params;
  const post = posts.find((p) => p.id === id);
  res.render("edit", { post });
});

// UPDATE
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { content } = req.body;
  const post = posts.find((p) => p.id === id);
  post.content = content;
  res.redirect("/posts");
});

// DELETE
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  posts = posts.filter((p) => p.id !== id);
  res.redirect("/posts");
});

export default router;
