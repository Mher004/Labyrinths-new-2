import { Request, Response } from "express";
import Post from "../models/Post";
import { slugify } from "../utils/slugify";

export const createPost = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { slug, title, content, image } = req.body;

    // Validate input
    if (!title?.en || !title?.am || !content?.en || !content?.am || !image) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Validate slug if provided, or generate one
    const finalSlug = slug ? slug : slugify(title.en);

    const isValidSlug = /^[a-zA-Z0-9-]+$/.test(finalSlug);
    if (!isValidSlug) {
      return res.status(400).json({ error: "Invalid slug format" });
    }

    // Check if slug is unique
    const existingPost = await Post.findOne({ slug: finalSlug });
    if (existingPost) {
      return res.status(400).json({ error: "Slug already exists" });
    }

    // Create a new post
    const newPost = new Post({
      slug: finalSlug,
      title,
      content,
      image,
    });

    // Save to database
    await newPost.save();

    return res
      .status(201)
      .json({ message: "Post created successfully", post: newPost });
  } catch (error) {
    console.error("Error creating post:", error);
    return res.status(500).json({ error: "Failed to create post" });
  }
};

export const getPosts = async (req: Request, res: Response): Promise<Response> => {
  try {
    const lang = (req.query.lang as string) || "en";

    if (!["en", "am"].includes(lang)) {
      return res.status(400).json({ error: "Invalid language parameter" });
    }

    const posts = await Post.find().sort({ createdAt: -1 }); // Sort by createdAt descending

    const translatedPosts = posts.map((post) => ({
      id: post._id,
      slug: post.slug,
      title: post.title[lang as "en" | "am"],
      content: post.content[lang as "en" | "am"],
      image: post.image,
      createdAt: post.createdAt,
    }));

    return res.status(200).json(translatedPosts);
  } catch (error) {
    console.error("Error retrieving posts:", error);
    return res.status(500).json({ error: "Failed to retrieve posts" });
  }
};


export const getPostBySlug = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { slug } = req.params;
    const lang = (req.query.lang as string) || "en"; // Default to English if no lang is specified

    // Validate `lang` parameter
    if (!["en", "am"].includes(lang)) {
      return res.status(400).json({ error: "Invalid language parameter" });
    }

    const post = await Post.findOne({ slug });

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    return res.status(200).json({
      id: post._id,
      slug: post.slug,
      title: post.title[lang as "en" | "am"], // Explicitly type `lang`
      content: post.content[lang as "en" | "am"], // Explicitly type `lang`
      image: post.image,
    });
  } catch (error) {
    console.error("Error retrieving post by slug:", error);
    return res.status(500).json({ error: "Failed to retrieve post" });
  }
};
