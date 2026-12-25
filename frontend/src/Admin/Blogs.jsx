
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  FileText,
  RefreshCw,
  ExternalLink,
  Eye,
  EyeOff,
  X,
} from "lucide-react";

import adminApi from "./adminApi";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await adminApi("/api/blogs/admin/all");
      setBlogs(result.blogs || []);
    } catch (err) {
      setError(err.message || "Blogs load nahi ho sake.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const publishedCount = blogs.filter(
    (blog) => blog.isPublished === true
  ).length;

  const draftCount = blogs.length - publishedCount;

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        blog.title?.toLowerCase().includes(searchText) ||
        blog.category?.toLowerCase().includes(searchText) ||
        blog.author?.toLowerCase().includes(searchText);

      const matchesFilter =
        filter === "all" ||
        (filter === "published" && blog.isPublished === true) ||
        (filter === "draft" && blog.isPublished !== true);

      return matchesSearch && matchesFilter;
    });
  }, [blogs, search, filter]);

  const handleTogglePublish = async (blog) => {
    const newStatus = !blog.isPublished;

    try {
      setUpdatingId(blog._id);
      setError("");

      const result = await adminApi(`/api/blogs/${blog._id}`, {
        method: "PUT",
        body: JSON.stringify({
          isPublished: newStatus,
        }),
      });

      setBlogs((prev) =>
        prev.map((item) =>
          item._id === blog._id
            ? {
                ...item,
                ...(result.blog || {}),
                isPublished: newStatus,
              }
            : item
        )
      );
    } catch (err) {
      setError(err.message || "Blog status update nahi ho saka.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await adminApi(`/api/blogs/${id}`, {
        method: "DELETE",
      });

      setBlogs((prev) => prev.filter((blog) => blog._id !== id));
    } catch (err) {
      alert(err.message || "Blog delete nahi ho saka.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div
      className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#C9A45C]">
              Content Management
            </p>

            <h1 className="text-2xl font-bold text-[#071F38] sm:text-3xl">
              Blog Management
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage, edit and publish your articles.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={fetchBlogs}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              to="/admin/blogs/create"
              className="flex items-center gap-2 rounded-lg bg-[#0A3D6F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#071F38]"
            >
              <Plus size={18} />
              Add New Blog
            </Link>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            title="Total Blogs"
            value={blogs.length}
            icon={<FileText size={22} />}
          />

          <StatCard
            title="Published Blogs"
            value={publishedCount}
            icon={<Eye size={22} />}
          />

          <StatCard
            title="Draft Blogs"
            value={draftCount}
            icon={<EyeOff size={22} />}
          />
        </div>

        {/* Main Content */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          {/* Search and Filter */}
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search blogs, category or author..."
                className="w-full rounded-lg border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#0A3D6F] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {["all", "published", "draft"].map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition ${
                    filter === item
                      ? "bg-[#0A3D6F] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {item === "all"
                    ? "All Blogs"
                    : item === "published"
                    ? "Published"
                    : "Draft"}
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="m-5 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}

              <button onClick={() => setError("")}>
                <X size={18} />
              </button>
            </div>
          )}

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-gray-50">
                <tr>
                  {[
                    "Blog",
                    "Category",
                    "Author",
                    "Status",
                    "Date",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className={`px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 ${
                        heading === "Actions" ? "text-right" : ""
                      }`}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="py-16 text-center text-gray-500">
                      <RefreshCw
                        size={24}
                        className="mx-auto mb-3 animate-spin text-[#0A3D6F]"
                      />
                      Loading blogs...
                    </td>
                  </tr>
                ) : filteredBlogs.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-16 text-center">
                      <FileText
                        size={35}
                        className="mx-auto mb-3 text-gray-300"
                      />

                      <p className="font-semibold text-gray-700">
                        No blogs found
                      </p>

                      <p className="mt-1 text-sm text-gray-400">
                        Try another search or add a new blog.
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredBlogs.map((blog) => (
                    <tr key={blog._id} className="transition hover:bg-gray-50">

                      {/* Blog */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {blog.image ? (
                            <img
                              src={blog.image}
                              alt={blog.title}
                              loading="lazy"
                              className="h-14 w-16 rounded-lg border border-gray-100 object-cover"
                            />
                          ) : (
                            <div className="flex h-14 w-16 items-center justify-center rounded-lg bg-blue-50 text-[#0A3D6F]">
                              <FileText size={22} />
                            </div>
                          )}

                          <div className="max-w-xs">
                            <p className="line-clamp-2 font-semibold text-[#071F38]">
                              {blog.title}
                            </p>

                            <p className="mt-1 line-clamp-1 text-xs text-gray-400">
                              {blog.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4">
                        <span className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#0A3D6F]">
                          {blog.category || "General"}
                        </span>
                      </td>

                      {/* Author */}
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {blog.author || "Admin"}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        {blog.isPublished ? (
                          <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700">
                            Published
                          </span>
                        ) : (
                          <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
                            Draft
                          </span>
                        )}
                      </td>

                      {/* Date */}
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {blog.createdAt
                          ? new Date(blog.createdAt).toLocaleDateString()
                          : "-"}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">

                          <button
                            onClick={() => handleTogglePublish(blog)}
                            disabled={updatingId === blog._id}
                            title={blog.isPublished ? "Unpublish Blog" : "Publish Blog"}
                            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition disabled:opacity-50 ${
                              blog.isPublished
                                ? "border-amber-200 text-amber-700 hover:bg-amber-50"
                                : "border-green-200 text-green-700 hover:bg-green-50"
                            }`}
                          >
                            {updatingId === blog._id ? (
                              <RefreshCw size={15} className="animate-spin" />
                            ) : blog.isPublished ? (
                              <EyeOff size={15} />
                            ) : (
                              <Eye size={15} />
                            )}

                            {blog.isPublished ? "Unpublish" : "Publish"}
                          </button>

                          <Link
                            to={`/blog/${blog.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="View Blog"
                            className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#0A3D6F]"
                          >
                            <ExternalLink size={17} />
                          </Link>

                          <Link
                            to={`/admin/blogs/edit/${blog._id}`}
                            title="Edit Blog"
                            className="rounded-lg border border-blue-100 p-2 text-[#0A3D6F] transition hover:bg-blue-50"
                          >
                            <Edit size={17} />
                          </Link>

                          <button
                            onClick={() => handleDelete(blog._id)}
                            disabled={deletingId === blog._id}
                            title="Delete Blog"
                            className="rounded-lg border border-red-100 p-2 text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                          >
                            {deletingId === blog._id ? (
                              <RefreshCw size={17} className="animate-spin" />
                            ) : (
                              <Trash2 size={17} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 px-6 py-4">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-[#071F38]">
                {filteredBlogs.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-[#071F38]">
                {blogs.length}
              </span>{" "}
              blogs
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h2 className="mt-2 text-3xl font-bold text-[#071F38]">
            {value}
          </h2>
        </div>

        <div className="rounded-xl bg-blue-50 p-3 text-[#0A3D6F]">
          {icon}
        </div>
      </div>
    </div>
  );
}
