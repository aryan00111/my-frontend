import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const LatestNewsSection = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("/api/public/blogs?per_page=4")
      .then((r) => r.json())
      .then((data) => setBlogs(data.data || []))
      .catch(() => {});
  }, []);

  return (
    <section className="relative bg-[#f8f9fc] py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#0d2c54] leading-tight">
          Our Latest <span className="text-blue-600">News</span>
        </h2>
        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
          Stay updated with the latest events, workshops, and fun activities.
        </p>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {blogs.length === 0 ? (
          <div className="col-span-4 text-center py-8 text-gray-400">
            No news available
          </div>
        ) : (
          blogs.map((news) => (
            <Link
              key={news.id}
              to="/blog"
              className="group relative rounded-3xl overflow-hidden shadow-2xl bg-white/70 backdrop-blur-lg hover:scale-105 transform transition duration-500"
            >
              <div className="w-full overflow-hidden">
                {news.image ? (
                  <img
                    src={`/storage/${news.image}`}
                    alt={news.title}
                    className="w-full h-auto object-contain group-hover:scale-110 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-100 flex items-center justify-center text-4xl">
                    📝
                  </div>
                )}
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-[#0d2c54] group-hover:text-blue-600 transition">
                  {news.title}
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  {news.published_at
                    ? new Date(news.published_at).toLocaleDateString()
                    : ""}
                </p>
              </div>
            </Link>
          ))
        )}
      </div>
      <div className="text-center mt-12">
        <Link
          to="/blog"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 transition duration-300"
        >
          View More
        </Link>
      </div>
    </section>
  );
};

export default LatestNewsSection;
