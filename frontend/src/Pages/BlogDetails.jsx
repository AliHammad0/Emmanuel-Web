
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, User, BookOpen } from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://emmanuel-web-backend.vercel.app"
).replace(/\/$/, "");

export default function BlogDetails() {
  const { slug } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/blogs/${encodeURIComponent(slug)}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Blog not found");
        }

        setBlog(data.blog);
      } catch (err) {
        setError(err.message || "Unable to load blog.");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchBlog();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="py-32 text-center text-gray-500">
        Loading blog...
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-2xl font-bold text-[#0A3D6F]">
          Blog Not Found
        </h2>

        <p className="mt-3 text-gray-500">{error}</p>

        <Link
          to="/blog"
          className="mt-6 inline-block font-bold text-[#C9A45C]"
        >
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <section
      className="mx-auto max-w-5xl px-6 py-16"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 font-bold text-[#0A3D6F] hover:text-[#C9A45C]"
      >
        <ArrowLeft size={18} />
        Back to Blogs
      </Link>

      <div className="mt-10">
        <span className="text-sm font-bold uppercase tracking-widest text-[#C9A45C]">
          {blog.category || "GENERAL"}
        </span>

        <h1 className="mt-5 text-3xl font-bold leading-tight text-[#0A3D6F] md:text-5xl">
          {blog.title}
        </h1>

        <p className="mt-5 text-lg leading-8 text-gray-500">
          {blog.excerpt}
        </p>

        <div className="mt-7 flex flex-wrap gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-2">
            <User size={16} />
            {blog.author || "ETechCore Solution"}
          </span>

          <span className="flex items-center gap-2">
            <Calendar size={16} />
            {blog.createdAt
              ? new Date(blog.createdAt).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : ""}
          </span>
        </div>

        {(blog.image || blog.featuredImage) && (
          <img
            src={blog.image || blog.featuredImage}
            alt={blog.title || "Blog image"}
            className="mt-10 max-h-[500px] w-full rounded-2xl object-cover"
          />
        )}

        <article className="mt-10 whitespace-pre-line text-lg leading-9 text-gray-700">
          {blog.content}
        </article>

        <div className="mt-14 rounded-2xl bg-[#071F38] p-8 text-center text-white">
          <BookOpen
            size={35}
            className="mx-auto text-[#C9A45C]"
          />

          <h2 className="mt-4 text-2xl font-bold">
            Keep Growing With Purpose
          </h2>

          <p className="mt-3 text-gray-300">
            Continue your journey of faith, entrepreneurship and success.
          </p>

          <Link
            to="/contact"
            className="mt-6 inline-block rounded-lg bg-[#C9A45C] px-7 py-3 font-bold text-white"
          >
            Share Your Story
          </Link>
        </div>
      </div>
    </section>
  );
}
