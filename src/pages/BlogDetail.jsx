import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/public/blogs/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        setBlog(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading)
    return (
      <div className="min-h-screen bg-sky-50 flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );

  if (!blog)
    return (
      <div className="min-h-screen bg-sky-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-3">📝</p>
          <p className="text-gray-400 mb-4">Blog not found</p>
          <Link
            to="/blog"
            className="bg-blue-500 text-white px-5 py-2 rounded-lg text-sm hover:bg-blue-600"
          >
            ← Back to Blogs
          </Link>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-sky-50 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-700 mb-6 text-sm font-medium"
        >
          ← Back to Blogs
        </Link>

        {/* Blog Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Image */}
          {blog.image ? (
            <div className="w-full overflow-hidden flex items-center justify-center bg-gray-100">
              <img
                src={`/storage/${blog.image}`}
                alt={blog.title}
                className="w-full h-auto object-contain"
              />
            </div>
          ) : (
            <div className="w-full h-72 bg-blue-100 flex items-center justify-center text-6xl">
              📝
            </div>
          )}

          <div className="p-8">
            {/* Category & Date */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs capitalize font-medium">
                {blog.category}
              </span>
              {blog.published_at && (
                <span className="text-gray-400 text-sm">
                  {new Date(blog.published_at).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              )}
              {blog.author && (
                <span className="text-gray-400 text-sm">
                  • ✍️ {blog.author}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
              {blog.title}
            </h1>

            {/* Content */}
            <div
              className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
