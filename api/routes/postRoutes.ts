import express from "express";
import {
  createPost,
  getPostBySlug,
  getPosts,
} from "../controllers/postController";
import authMiddleware from "../middlewares/authMiddleware";

const router = express.Router();

router.post("/posts", authMiddleware, (req, res) => {
  createPost(req, res).catch((err) => {
    console.error("Error in createPost:", err);
    res.status(500).json({ error: "Internal server error" });
  });
});

router.get("/posts", (req, res) => {
  getPosts(req, res).catch((err) => {
    console.error("Error in getPosts:", err);
    res.status(500).json({ error: "Internal server error" });
  });
});

router.get("/posts/:slug", (req, res) => {
  getPostBySlug(req, res).catch((err) => {
    console.error("Error in getPostBySlug:", err);
    res.status(500).json({ error: "Internal server error" });
  });
});

export default router;
