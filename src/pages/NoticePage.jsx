import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const borderColors = [
  "from-pink-400 to-rose-500",
  "from-blue-400 to-blue-600",
  "from-green-400 to-green-600",
  "from-purple-400 to-purple-600",
  "from-orange-400 to-orange-600",
  "from-red-400 to-red-600",
];

const Modal = ({ notice, onClose }) => {
  if (!notice) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-6 text-white">
          <div className="flex justify-between items-start">
            <div className="flex-1 pr-4">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-pink-100 text-pink-700 mb-3 inline-block">
                📢 Notice
              </span>
              <h2 className="text-xl font-bold leading-tight">
                {notice.title}
              </h2>
              {notice.published_at && (
                <p className="text-white/80 text-sm mt-1">
                  📅{" "}
                  {new Date(notice.published_at).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="bg-white/20 hover:bg-white/30 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold shrink-0"
            >
              ✕
            </button>
          </div>
        </div>
        <div className="p-6">
          {notice.content ? (
            <p className="text-gray-700 leading-relaxed text-sm">
              {notice.content}
            </p>
          ) : (
            <p className="text-gray-400 text-sm italic">
              No additional details available.
            </p>
          )}
          {notice.expires_at && (
            <div className="mt-4 bg-red-50 rounded-xl p-3 text-sm text-red-600">
              ⏰ Expires:{" "}
              <strong>
                {new Date(notice.expires_at).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </strong>
            </div>
          )}
          {notice.attachment && (
            <a
              href={`/storage/${notice.attachment}`}
              target="_blank"
              rel="noreferrer"
              className="w-full mt-4 bg-red-500 text-white py-3 rounded-xl font-semibold text-sm hover:bg-red-600 transition flex items-center justify-center gap-2"
            >
              📄 View / Download PDF
            </a>
          )}
          <button
            onClick={onClose}
            className="w-full mt-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const NoticePage = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("/api/public/notices")
      .then((r) => r.json())
      .then((data) => {
        setNotices(data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const generalNotices = notices.filter((n) => n.type !== "holiday");
  const filtered = generalNotices.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 to-rose-600 rounded-2xl p-8 text-white mb-8 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-4xl">
              📢
            </div>
            <div>
              <h1 className="text-3xl font-bold">Latest Notices</h1>
              <p className="text-white/80 mt-1">
                Stay updated with school announcements
              </p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notices..."
            className="w-full pl-11 pr-4 py-3 bg-white border-2 border-gray-200 rounded-xl outline-none focus:border-pink-400 transition text-sm shadow-sm"
          />
        </div>

        {/* Notices List */}
        {loading ? (
          <div className="bg-white rounded-2xl shadow p-12 text-center text-gray-400">
            Loading...
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-12 text-center">
            <p className="text-5xl mb-3">📋</p>
            <p className="text-gray-400">No notices found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((notice, i) => (
              <div
                key={notice.id}
                onClick={() => setSelected(notice)}
                className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition group"
              >
                {/* Color bar */}
                <div
                  className={`bg-gradient-to-r ${borderColors[i % borderColors.length]} h-1.5 w-full`}
                ></div>

                <div className="p-5 flex items-center justify-between gap-4">
                  {/* Left — icon + date */}
                  <div
                    className={`bg-gradient-to-r ${borderColors[i % borderColors.length]} rounded-2xl p-3 text-white flex flex-col items-center justify-center min-w-16 shrink-0`}
                  >
                    <span className="text-xl font-bold leading-none">
                      {notice.published_at
                        ? new Date(notice.published_at).getDate()
                        : "—"}
                    </span>
                    <span className="text-xs font-medium mt-0.5">
                      {notice.published_at
                        ? new Date(notice.published_at).toLocaleDateString(
                            "en-IN",
                            { month: "short" },
                          )
                        : ""}
                    </span>
                    <span className="text-xs opacity-80">
                      {notice.published_at
                        ? new Date(notice.published_at).getFullYear()
                        : ""}
                    </span>
                  </div>

                  {/* Middle — title + content */}
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-sm group-hover:text-pink-600 transition">
                      {notice.title}
                    </h3>
                    {notice.content && (
                      <p className="text-gray-500 text-xs mt-1 line-clamp-2">
                        {notice.content}
                      </p>
                    )}
                    {notice.attachment && (
                      <span className="text-red-400 text-xs mt-1 inline-block">
                        📄 PDF Attached
                      </span>
                    )}
                  </div>

                  {/* Right — badge */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="bg-pink-100 text-pink-600 text-xs px-2 py-1 rounded-full font-medium">
                      Notice
                    </span>
                    <span className="text-pink-400 text-xs opacity-0 group-hover:opacity-100 transition">
                      View →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Back */}
        <div className="text-center mt-8">
          <Link to="/" className="text-gray-400 hover:text-gray-600 text-sm">
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* Modal */}
      <Modal notice={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

export default NoticePage;
