
import express from "express";

import Blog from "../model/blog.js";

import {
  createBlog,
  getBlogs,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
} from "../controllers/blog.js";

import adminAuth from "../middleware/adminAuth.js";

const blogRoutes = express.Router();

/* =====================================
   ADMIN ROUTES
===================================== */

// Get All Blogs (Published + Draft)
blogRoutes.get("/admin/all", adminAuth, async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: blogs.length,
      blogs,
    });
  } catch (error) {
    console.error("Admin Get Blogs Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch blogs",
    });
  }
});

// Create Blog
blogRoutes.post("/", adminAuth, createBlog);

// Update Blog
blogRoutes.put("/:id", adminAuth, updateBlog);

// Delete Blog
blogRoutes.delete("/:id", adminAuth, deleteBlog);


/* =====================================
   PUBLIC ROUTES
===================================== */

// Get Published Blogs
blogRoutes.get("/", getBlogs);

// Get Single Blog by Slug
blogRoutes.get("/:slug", getBlogBySlug);


export default blogRoutes;
