
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, User, BookOpen } from "lucide-react";

const API_URL = "http://localhost:8080";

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
          `${API_URL}/api/blogs/${slug}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Blog not found");
        }

        setBlog(data.blog);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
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
        <p className="text-gray-500 mt-3">{error}</p>
        <Link
          to="/blog"
          className="inline-block mt-6 text-[#C9A45C] font-bold"
        >
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <section
      className="max-w-5xl mx-auto px-6 py-16"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-[#0A3D6F] font-bold hover:text-[#C9A45C]"
      >
        <ArrowLeft size={18} />
        Back to Blogs
      </Link>

      <div className="mt-10">
        <span className="text-[#C9A45C] font-bold tracking-widest text-sm uppercase">
          {blog.category}
        </span>

        <h1 className="text-3xl md:text-5xl font-bold text-[#0A3D6F] mt-5 leading-tight">
          {blog.title}
        </h1>

        <p className="text-gray-500 text-lg mt-5 leading-8">
          {blog.excerpt}
        </p>

        <div className="flex flex-wrap gap-6 mt-7 text-sm text-gray-500">
          <span className="flex items-center gap-2">
            <User size={16} />
            {blog.author}
          </span>

          <span className="flex items-center gap-2">
            <Calendar size={16} />
            {new Date(blog.createdAt).toLocaleDateString()}
          </span>
        </div>

        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full max-h-[500px] object-cover rounded-2xl mt-10"
          />
        )}

        <article className="mt-10 text-gray-700 text-lg leading-9 whitespace-pre-line">
          {blog.content}
        </article>

        <div className="mt-14 p-8 rounded-2xl bg-[#071F38] text-white text-center">
          <BookOpen
            size={35}
            className="mx-auto text-[#C9A45C]"
          />

          <h2 className="text-2xl font-bold mt-4">
            Keep Growing With Purpose
          </h2>

          <p className="text-gray-300 mt-3">
            Continue your journey of faith, entrepreneurship and success.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-6 bg-[#C9A45C] text-white px-7 py-3 rounded-lg font-bold"
          >
            Share Your Story
          </Link>
        </div>
      </div>
    </section>
  );
}
