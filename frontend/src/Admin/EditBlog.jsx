
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Loader2,
  ImagePlus,
  X,
  FileText,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://emmanuel-web-backend.vercel.app"
).replace(/\/$/, "");

const categories = ["Faith", "Business", "Mindset", "General"];

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    category: "General",
    description: "",
    content: "",
    author: "",
    imageUrl: "",
    publicId: "",
  });

  const token = localStorage.getItem("adminToken");

  // Load Existing Blog
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError("");

        if (!token) {
          throw new Error("Admin login required. Please login again.");
        }

        const response = await fetch(
          `${API_URL}/api/blogs/${encodeURIComponent(id)}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json().catch(() => ({}));

        if (!response.ok || result.success === false) {
          throw new Error(result.message || "Blog could not be loaded.");
        }

        const blog =
          result.blog ||
          result.data?.blog ||
          result.data ||
          result;

        if (!blog || !blog._id) {
          throw new Error("Blog not found.");
        }

        const existingImage =
          blog.imageUrl ||
          blog.image ||
          blog.thumbnail ||
          "";

        setFormData({
          title: blog.title || "",
          slug: blog.slug || "",
          category: blog.category || "General",
          description:
            blog.description ||
            blog.shortDescription ||
            "",
          content: blog.content || "",
          author: blog.author || "",
          imageUrl: existingImage,
          publicId: blog.publicId || blog.imagePublicId || "",
        });

        setImagePreview(existingImage);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBlog();
    } else {
      setError("Blog ID is missing.");
      setLoading(false);
    }
  }, [id, token]);

  // Handle Input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "title" && !prev.slug
        ? {
            slug: value
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, ""),
          }
        : {}),
    }));
  };

  // Select Image
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setSuccess("");

    if (imagePreview && imageFile) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(file);

    const preview = URL.createObjectURL(file);
    setImagePreview(preview);

    e.target.value = "";
  };

  // Upload Image to Cloudinary
  const uploadImage = async () => {
    if (!imageFile) return formData.imageUrl;

    try {
      setUploading(true);

      const uploadData = new FormData();
      uploadData.append("image", imageFile);

      const response = await fetch(`${API_URL}/api/upload`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: uploadData,
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Image upload failed.");
      }

      const uploadedUrl =
        result.imageUrl ||
        result.data?.imageUrl;

      if (!uploadedUrl) {
        throw new Error("Image URL missing from upload response.");
      }

      const uploadedPublicId =
        result.publicId ||
        result.data?.publicId ||
        "";

      setFormData((prev) => ({
        ...prev,
        imageUrl: uploadedUrl,
        publicId: uploadedPublicId,
      }));

      return {
        imageUrl: uploadedUrl,
        publicId: uploadedPublicId,
      };
    } finally {
      setUploading(false);
    }
  };

  // Update Blog
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    setError("");
    setSuccess("");

    if (!formData.title.trim()) {
      setError("Blog title is required.");
      return;
    }

    if (!formData.content.trim()) {
      setError("Blog content is required.");
      return;
    }

    try {
      setSaving(true);

      if (!token) {
        throw new Error("Admin login required. Please login again.");
      }

      let finalImageUrl = formData.imageUrl;
      let finalPublicId = formData.publicId;

      // Upload New Image
      if (imageFile) {
        const uploaded = await uploadImage();

        finalImageUrl = uploaded.imageUrl;
        finalPublicId = uploaded.publicId;
      }

      const payload = {
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        category: formData.category,
        description: formData.description.trim(),
        shortDescription: formData.description.trim(),
        content: formData.content,
        author: formData.author.trim(),
        imageUrl: finalImageUrl,
        publicId: finalPublicId,
      };

      const response = await fetch(
        `${API_URL}/api/blogs/${encodeURIComponent(id)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Blog update failed.");
      }

      setSuccess("Blog updated successfully!");

      setTimeout(() => {
        navigate("/admin/blogs");
      }, 1000);
    } catch (err) {
      setError(err.message || "Unable to update blog.");
    } finally {
      setSaving(false);
    }
  };

  // Remove Selected Image
  const removeImage = () => {
    if (imagePreview && imageFile) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(null);
    setImagePreview("");

    setFormData((prev) => ({
      ...prev,
      imageUrl: "",
      publicId: "",
    }));
  };

  // Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2
            className="animate-spin text-blue-700 mx-auto mb-3"
            size={35}
          />
          <p className="text-gray-600 font-medium">
            Loading blog...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              to="/admin/blogs"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-700 mb-3"
            >
              <ArrowLeft size={17} />
              Back to Blogs
            </Link>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#071F38]">
              Edit Blog
            </h1>

            <p className="text-gray-500 mt-1 text-sm">
              Update your article information and content.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <FileText className="text-[#C9A45C]" size={28} />
            <span className="font-bold text-[#071F38]">
              ETechCore Solution
            </span>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-5 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-5 text-sm">
            {success}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Basic Information */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-7">
            <h2 className="text-lg font-bold text-[#071F38] mb-1">
              Blog Information
            </h2>

            <p className="text-gray-500 text-sm mb-6">
              Edit the basic details of your article.
            </p>

            <div className="space-y-5">

              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Blog Title *
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter blog title"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#C9A45C] focus:ring-2 focus:ring-yellow-100"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  URL Slug
                </label>

                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  placeholder="blog-url-slug"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#C9A45C]"
                />

                <p className="text-xs text-gray-400 mt-2">
                  Example: yourwebsite.com/blog/your-blog-slug
                </p>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category *
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-[#C9A45C]"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Short Description / Excerpt
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Write a short description..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none resize-y focus:border-[#C9A45C]"
                />
              </div>

              {/* Author */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Author
                </label>

                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="Enter author name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#C9A45C]"
                />
              </div>
            </div>
          </div>

          {/* Blog Image */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-7">
            <h2 className="text-lg font-bold text-[#071F38] mb-2">
              Blog Featured Image
            </h2>

            <p className="text-sm text-gray-500 mb-5">
              JPG, PNG or WEBP. Maximum image size: 5MB.
            </p>

            {imagePreview ? (
              <div className="relative max-w-lg">
                <img
                  src={imagePreview}
                  alt="Blog preview"
                  className="w-full h-64 object-cover rounded-xl border border-gray-200"
                />

                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-3 right-3 bg-red-600 text-white p-2 rounded-full hover:bg-red-700"
                  aria-label="Remove image"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-10 cursor-pointer hover:border-[#C9A45C] hover:bg-yellow-50/30 transition">
                <ImagePlus size={38} className="text-gray-400 mb-3" />

                <span className="font-semibold text-gray-700">
                  Click to upload image
                </span>

                <span className="text-xs text-gray-400 mt-2">
                  JPG, PNG, WEBP up to 5MB
                </span>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}

            {imagePreview && (
              <label className="inline-flex items-center gap-2 mt-4 px-4 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-50">
                <ImagePlus size={17} />
                Change Image

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Blog Content */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-7">
            <h2 className="text-lg font-bold text-[#071F38] mb-2">
              Blog Content *
            </h2>

            <p className="text-sm text-gray-500 mb-5">
              Write or update your complete article.
            </p>

            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="18"
              required
              placeholder="Write your complete blog article here..."
              className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none resize-y focus:border-[#C9A45C] focus:ring-2 focus:ring-yellow-100 leading-7 text-gray-700"
            />

            <div className="text-xs text-gray-400 text-right mt-2">
              {formData.content.length} characters
            </div>
          </div>

          {/* Buttons */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col sm:flex-row justify-between gap-3">
            <Link
              to="/admin/blogs"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition"
            >
              <ArrowLeft size={18} />
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving || uploading}
              className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#C9A45C] hover:bg-[#B58B54] text-[#071F38] font-bold transition disabled:opacity-60"
            >
              {saving || uploading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  {uploading ? "Uploading Image..." : "Updating Blog..."}
                </>
              ) : (
                <>
                  <Save size={19} />
                  Update Blog
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
