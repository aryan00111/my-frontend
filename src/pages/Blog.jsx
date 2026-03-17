import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/public/blogs")
      .then((r) => r.json())
      .then((data) => {
        setBlogs(data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="min-h-screen bg-sky-50 flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading blogs...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-sky-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Our Blog</h2>
        {blogs.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-5xl mb-3">📝</p>
            <p className="text-gray-400">No blogs published yet</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {blogs.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
              >
                {post.image ? (
                  <div className="w-full overflow-hidden flex items-center justify-center bg-gray-100">
                    <img
                      src={`/storage/${post.image}`}
                      alt={post.title}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-full h-48 bg-blue-100 flex items-center justify-center text-4xl">
                    📝
                  </div>
                )}
                <div className="p-6 space-y-3">
                  <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs capitalize">
                    {post.category}
                  </span>
                  <h3 className="text-xl font-semibold">{post.title}</h3>
                  <p className="text-sm text-gray-500">
                    {post.published_at
                      ? new Date(post.published_at).toLocaleDateString()
                      : ""}
                    {post.author ? ` • ${post.author}` : ""}
                  </p>
                  <p className="text-gray-700 text-sm">
                    {post.content?.replace(/<[^>]*>/g, "").substring(0, 100)}...
                  </p>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-2 inline-block bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition text-sm"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
