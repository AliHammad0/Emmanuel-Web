
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  BookOpen,
  Heart,
  TrendingUp,
  ImageOff,
  Calendar,
  ArrowRight,
  User,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8080"
).replace(/\/$/, "");

const categoryIcons = {
  FAITH: Heart,
  BUSINESS: TrendingUp,
  MINDSET: BookOpen,
  GENERAL: BookOpen,
  TECHNOLOGY: BookOpen,
  EDUCATION: BookOpen,
  HEALTH: Heart,
  LIFESTYLE: BookOpen,
};

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/blogs`);

      const contentType =
        response.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        throw new Error("Invalid API response. Check backend.");
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load blogs.");
      }

      setBlogs(data.blogs || []);
    } catch (err) {
      setError(err.message || "Unable to load blogs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <section
      className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      {/* Page Header */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-bold tracking-[0.2em] text-[#C9A45C]">
          BLOG & INSPIRATION
        </span>

        <h1 className="mt-4 text-3xl font-bold leading-tight text-[#0A3D6F] sm:text-4xl md:text-5xl">
          Ideas That Inspire Growth
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-500">
          Explore ideas about faith, entrepreneurship, mindset
          and personal development.
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <div className="mt-14 grid auto-rows-fr grid-cols-1 items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white"
            >
              <div className="aspect-video w-full animate-pulse bg-gray-200" />

              <div className="flex flex-1 flex-col space-y-4 p-7">
                <div className="h-3 w-24 animate-pulse rounded bg-gray-200" />
                <div className="h-6 w-full animate-pulse rounded bg-gray-200" />
                <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
                <div className="h-4 w-3/4 animate-pulse rounded bg-gray-100" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="py-16 text-center">
          <p className="mb-5 text-red-500">{error}</p>

          <button
            type="button"
            onClick={fetchBlogs}
            className="rounded-lg bg-[#0A3D6F] px-6 py-3 font-bold text-white transition hover:bg-[#071F38]"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && blogs.length === 0 && (
        <div className="py-20 text-center">
          <BookOpen
            size={48}
            className="mx-auto text-[#C9A45C]"
          />

          <h2 className="mt-5 text-xl font-bold text-[#0A3D6F]">
            No Articles Available
          </h2>

          <p className="mt-2 text-gray-500">
            New inspiring articles will be available soon.
          </p>
        </div>
      )}

      {/* Blog Cards */}
      {!loading && !error && blogs.length > 0 && (
        <div className="mt-14 grid auto-rows-fr grid-cols-1 items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => {
            const Icon =
              categoryIcons[blog.category?.toUpperCase()] ||
              BookOpen;

            const imageUrl =
              blog.image || blog.featuredImage || "";

            return (
              <article
                key={blog._id}
                className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Same Size Image */}
                <Link
                  to={`/blog/${blog.slug}`}
                  className="block aspect-video w-full shrink-0 overflow-hidden bg-gray-100"
                >
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={blog.title || "Blog image"}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.nextElementSibling?.classList.remove("hidden");
                      }}
                    />
                  ) : null}

                  <div
                    className={`h-full w-full items-center justify-center ${
                      imageUrl ? "hidden" : "flex"
                    }`}
                  >
                    <ImageOff
                      size={40}
                      className="text-gray-400"
                    />
                  </div>
                </Link>

                {/* Blog Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">

                  {/* Category */}
                  <div className="flex items-center gap-2">
                    <Icon
                      size={17}
                      className="shrink-0 text-[#C9A45C]"
                    />

                    <span className="truncate text-xs font-bold uppercase tracking-widest text-[#C9A45C]">
                      {blog.category || "GENERAL"}
                    </span>
                  </div>

                  {/* Title */}
                  <Link to={`/blog/${blog.slug}`}>
                    <h2 className="mt-4 line-clamp-2 min-h-[56px] text-xl font-bold leading-7 text-[#0A3D6F] transition-colors duration-200 hover:text-[#C9A45C]">
                      {blog.title}
                    </h2>
                  </Link>

                  {/* Excerpt */}
                  <p className="mt-3 line-clamp-3 min-h-[84px] leading-7 text-gray-500">
                    {blog.excerpt || ""}
                  </p>

                  {/* Author and Date */}
                  <div className="mt-auto flex min-h-[52px] flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5 text-xs text-gray-400">
                    <span className="flex min-w-0 items-center gap-2">
                      <User size={14} className="shrink-0" />

                      <span className="max-w-[150px] truncate">
                        {blog.author || "ETechCore Solution"}
                      </span>
                    </span>

                    <span className="flex shrink-0 items-center gap-2">
                      <Calendar size={14} />

                      {blog.createdAt
                        ? new Date(blog.createdAt).toLocaleDateString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )
                        : ""}
                    </span>
                  </div>

                  {/* Read More */}
                  <Link
                    to={`/blog/${blog.slug}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 font-bold text-[#0A3D6F] transition hover:text-[#C9A45C]"
                  >
                    Read Full Article

                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
