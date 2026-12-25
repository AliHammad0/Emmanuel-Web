
import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ImagePlus,
  Send,
  FileText,
  X,
  Loader2,
  Upload,
  Eye,
  EyeOff,
  ChevronDown,
} from "lucide-react";

import adminApi from "./adminApi";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://emmanuel-web-backend.vercel.app"
).replace(/\/$/, "");

const BLOG_CATEGORIES = [
  "Faith",
  "Business",
  "Mindset",
  "Technology",
  "Education",
  "Health",
  "Lifestyle",
  "General",
];

export default function BlogCreate() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "",
    excerpt: "",
    content: "",
    featuredImage: "",
    status: "published",
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#0A3D6F] focus:ring-2 focus:ring-blue-100";

  const imagePreview = useMemo(() => {
    if (selectedImage) {
      return URL.createObjectURL(selectedImage);
    }

    return form.featuredImage;
  }, [selectedImage, form.featuredImage]);

  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "title" && {
        slug: value
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
      }),
    }));
  };

  // Select Image
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");

    if (!file.type.startsWith("image/")) {
      setError("Only image files are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    setSelectedImage(file);

    setForm((prev) => ({
      ...prev,
      featuredImage: "",
    }));
  };

  // Upload Image to Cloudinary
  const uploadFeaturedImage = async () => {
    if (!selectedImage) {
      return form.featuredImage;
    }

    const imageData = new FormData();
    imageData.append("image", selectedImage);

    setUploading(true);

    try {
      const result = await adminApi("/api/upload", {
        method: "POST",
        body: imageData,
      });

      if (!result.success || !result.imageUrl) {
        throw new Error(result.message || "Image upload failed.");
      }

      return result.imageUrl;
    } finally {
      setUploading(false);
    }
  };

  // Create Blog
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || uploading) return;

    setError("");

    if (!form.title.trim()) {
      setError("Blog title is required.");
      return;
    }

    if (!form.category) {
      setError("Please select a blog category.");
      return;
    }

    if (!form.content.trim()) {
      setError("Blog content is required.");
      return;
    }

    try {
      setLoading(true);

      const imageUrl = await uploadFeaturedImage();

      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim(),
        category: form.category,
        excerpt: form.excerpt.trim(),
        content: form.content.trim(),
        featuredImage: imageUrl,
        status: form.status,
      };

      const data = await adminApi("/api/blogs", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (!data.success) {
        throw new Error(data.message || "Blog could not be saved.");
      }

      navigate("/admin/blogs");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Remove Selected Image
  const removeImage = () => {
    setSelectedImage(null);

    setForm((prev) => ({
      ...prev,
      featuredImage: "",
    }));

    const input = document.getElementById("blog-image");
    if (input) input.value = "";
  };

  return (
    <div
      className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => navigate("/admin/blogs")}
              className="mb-4 flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#0A3D6F]"
            >
              <ArrowLeft size={17} />
              Back to Blogs
            </button>

            <h1 className="text-2xl font-bold text-[#071F38] sm:text-3xl">
              Create New Blog
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Write and publish a new blog post.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3">
            <FileText size={19} className="text-[#C9A45C]" />
            <span className="text-sm font-semibold text-[#071F38]">
              New Article
            </span>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <span>{error}</span>

            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Close error"
            >
              <X size={18} />
            </button>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">

            {/* Blog Information */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-[#0A3D6F]">
                  <FileText size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-[#071F38]">
                    Blog Information
                  </h2>

                  <p className="text-xs text-gray-500">
                    Basic details of your article
                  </p>
                </div>
              </div>

              <div className="space-y-5">

                {/* Title */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Blog Title *
                  </label>

                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter blog title"
                    className={inputClass}
                    required
                  />
                </div>

                {/* Slug */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    URL Slug
                  </label>

                  <input
                    name="slug"
                    value={form.slug}
                    onChange={handleChange}
                    placeholder="blog-url-slug"
                    className={inputClass}
                  />

                  <p className="mt-2 text-xs text-gray-400">
                    Example: yourwebsite.com/blog/your-blog-slug
                  </p>
                </div>

                {/* Category Dropdown */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Blog Category *
                  </label>

                  <div className="relative">
                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer appearance-none pr-11 ${
                        !form.category ? "text-gray-400" : "text-gray-800"
                      }`}
                      required
                    >
                      <option value="" disabled>
                        Select a category
                      </option>

                      {BLOG_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                  </div>

                  <p className="mt-2 text-xs text-gray-400">
                    Select the category that best matches your article.
                  </p>
                </div>

                {/* Excerpt */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Short Description / Excerpt
                  </label>

                  <textarea
                    name="excerpt"
                    value={form.excerpt}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Write a short description..."
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Blog Content */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-5 font-bold text-[#071F38]">
                Blog Content *
              </h2>

              <textarea
                name="content"
                value={form.content}
                onChange={handleChange}
                rows={18}
                placeholder="Start writing your complete blog here..."
                className={`${inputClass} resize-y leading-7`}
                required
              />

              <p className="mt-2 text-right text-xs text-gray-400">
                {form.content.length} characters
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">

            {/* Featured Image */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h2 className="mb-4 font-bold text-[#071F38]">
                Featured Image
              </h2>

              <div className="mb-4 flex min-h-40 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-200 bg-gray-50">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Blog preview"
                    className="max-h-56 w-full object-cover"
                  />
                ) : (
                  <div className="text-center text-gray-400">
                    <ImagePlus size={35} className="mx-auto mb-2" />
                    <p className="text-xs">Image preview</p>
                  </div>
                )}
              </div>

              <label
                htmlFor="blog-image"
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-[#0A3D6F] transition hover:bg-blue-50"
              >
                <Upload size={17} />
                Choose Image
              </label>

              <input
                id="blog-image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />

              <p className="mt-3 text-center text-xs text-gray-400">
                JPG, PNG, WEBP. Maximum size 5MB.
              </p>

              {selectedImage && (
                <div className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-gray-50 p-3">
                  <span className="truncate text-xs text-gray-600">
                    {selectedImage.name}
                  </span>

                  <button
                    type="button"
                    onClick={removeImage}
                    className="shrink-0 text-red-500 hover:text-red-700"
                  >
                    <X size={17} />
                  </button>
                </div>
              )}
            </div>

            {/* Publishing Status */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h2 className="mb-4 font-bold text-[#071F38]">
                Publishing Status
              </h2>

              <div className="space-y-3">
                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                    form.status === "published"
                      ? "border-green-300 bg-green-50"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="status"
                    value="published"
                    checked={form.status === "published"}
                    onChange={handleChange}
                    className="accent-green-600"
                  />

                  <Eye size={19} className="text-green-600" />

                  <div>
                    <p className="text-sm font-bold text-green-700">
                      Publish
                    </p>
                    <p className="text-xs text-green-600">
                      Show on public website
                    </p>
                  </div>
                </label>

                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                    form.status === "draft"
                      ? "border-amber-300 bg-amber-50"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="status"
                    value="draft"
                    checked={form.status === "draft"}
                    onChange={handleChange}
                    className="accent-amber-600"
                  />

                  <EyeOff size={19} className="text-amber-600" />

                  <div>
                    <p className="text-sm font-bold text-amber-700">
                      Save as Draft
                    </p>
                    <p className="text-xs text-amber-600">
                      Only visible in admin dashboard
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Submit */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <button
                type="submit"
                disabled={loading || uploading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A3D6F] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#071F38] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {uploading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Uploading Image...
                  </>
                ) : loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Saving Blog...
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    {form.status === "published"
                      ? "Publish Blog"
                      : "Save Draft"}
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-xs text-gray-400">
                {form.status === "published"
                  ? "Your article will go live after publishing."
                  : "Your article will remain hidden from the public."}
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
