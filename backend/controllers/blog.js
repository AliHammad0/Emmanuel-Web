
import Blog from "../model/blog.js";

// Convert admin status into isPublished boolean
const getPublishStatus = (data) => {
  if (typeof data.isPublished === "boolean") {
    return data.isPublished;
  }

  if (typeof data.status === "string") {
    return data.status.toLowerCase() === "published";
  }

  return false;
};

// Create Blog
export const createBlog = async (req, res) => {
  try {
    const {
      title,
      excerpt,
      content,
      image,
      featuredImage,
      category,
      author,
      tags,
    } = req.body;

    const blog = await Blog.create({
      title,
      excerpt,
      content,
      image: image || featuredImage || "",
      category: category || "General",
      author: author || "ETechCore Solution",
      tags: tags || [],
      isPublished: getPublishStatus(req.body),
    });

    res.status(201).json({
      success: true,
      message: blog.isPublished
        ? "Blog published successfully"
        : "Blog saved as draft",
      blog,
    });
  } catch (error) {
    console.error("Create Blog Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Published Blogs - Public
export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({
      isPublished: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: blogs.length,
      blogs,
    });
  } catch (error) {
    console.error("Get Blogs Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Published Blog - Public
export const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({
      slug: req.params.slug,
      isPublished: true,
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    console.error("Get Blog Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Blog
export const updateBlog = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // Handle image field
    if (req.body.featuredImage !== undefined) {
      updateData.image = req.body.featuredImage;
    }

    delete updateData.featuredImage;

    // Update publish status only when admin sends it
    if (
      typeof req.body.isPublished === "boolean" ||
      typeof req.body.status === "string"
    ) {
      updateData.isPublished = getPublishStatus(req.body);
    }

    // Do not save frontend status field in MongoDB
    delete updateData.status;

    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      message: blog.isPublished
        ? "Blog published successfully"
        : "Blog saved as draft / unpublished",
      blog,
    });
  } catch (error) {
    console.error("Update Blog Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Blog
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    console.error("Delete Blog Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Blogs For Admin
export const getAllBlogsAdmin = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      total: blogs.length,
      blogs,
    });
  } catch (error) {
    console.error("Get Admin Blogs Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
