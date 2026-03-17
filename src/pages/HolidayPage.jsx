import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const monthColors = [
  "from-pink-400 to-pink-600",
  "from-blue-400 to-blue-600",
  "from-green-400 to-green-600",
  "from-purple-400 to-purple-600",
  "from-orange-400 to-orange-600",
  "from-red-400 to-red-600",
  "from-teal-400 to-teal-600",
  "from-indigo-400 to-indigo-600",
  "from-yellow-400 to-yellow-600",
  "from-rose-400 to-rose-600",
  "from-cyan-400 to-cyan-600",
  "from-lime-400 to-lime-600",
];

const Modal = ({ holiday, onClose }) => {
  if (!holiday) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 text-white">
          <div className="flex justify-between items-start">
            <div className="flex-1 pr-4">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-100 text-blue-700 mb-3 inline-block">
                📅 Holiday
              </span>
              <h2 className="text-xl font-bold leading-tight">
                {holiday.title}
              </h2>
              {holiday.published_at && (
                <p className="text-white/80 text-sm mt-1">
                  📅{" "}
                  {new Date(holiday.published_at).toLocaleDateString("en-IN", {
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

        {/* Body */}
        <div className="p-6">
          {/* Date Box */}
          <div className="bg-blue-50 rounded-2xl p-4 flex items-center gap-4 mb-4">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-4 text-white text-center min-w-16">
              <span className="text-2xl font-bold block leading-none">
                {holiday.published_at
                  ? new Date(holiday.published_at).getDate()
                  : "—"}
              </span>
              <span className="text-xs font-medium mt-1 block">
                {holiday.published_at
                  ? new Date(holiday.published_at).toLocaleDateString("en-IN", {
                      month: "short",
                    })
                  : ""}
              </span>
              <span className="text-xs opacity-80 block">
                {holiday.published_at
                  ? new Date(holiday.published_at).getFullYear()
                  : ""}
              </span>
            </div>
            <div>
              <p className="font-bold text-gray-800">{holiday.title}</p>
              <p className="text-blue-500 text-sm mt-1">🎉 Holiday</p>
            </div>
          </div>

          {holiday.content && (
            <p className="text-gray-700 leading-relaxed text-sm mb-4">
              {holiday.content}
            </p>
          )}

          {holiday.expires_at && (
            <div className="bg-orange-50 rounded-xl p-3 text-sm text-orange-600 mb-4">
              ⏰ Till:{" "}
              <strong>
                {new Date(holiday.expires_at).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </strong>
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const HolidayPage = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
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

  const holidays = notices.filter((n) => n.type === "holiday");

  const grouped = holidays.reduce((acc, holiday) => {
    const date = holiday.published_at ? new Date(holiday.published_at) : null;
    const month = date ? monthNames[date.getMonth()] : "Other";
    if (!acc[month]) acc[month] = [];
    acc[month].push(holiday);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-8 text-white mb-8 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-4xl">
              📅
            </div>
            <div>
              <h1 className="text-3xl font-bold">Holiday Calendar</h1>
              <p className="text-white/80 mt-1">
                School holidays & important dates
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl shadow p-12 text-center text-gray-400">
            Loading...
          </div>
        ) : holidays.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-12 text-center">
            <p className="text-5xl mb-3">📅</p>
            <p className="text-gray-400">No holidays listed yet</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(grouped).map(([month, items], idx) => (
              <div
                key={month}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                {/* Month Header */}
                <div
                  className={`bg-gradient-to-r ${monthColors[idx % monthColors.length]} px-6 py-3 text-white`}
                >
                  <h2 className="font-bold text-lg">📅 {month}</h2>
                </div>

                {/* Holidays */}
                <div className="divide-y">
                  {items.map((holiday, i) => (
                    <div
                      key={holiday.id}
                      onClick={() => setSelected(holiday)}
                      className="flex items-center gap-4 px-5 py-4 hover:bg-blue-50 transition cursor-pointer group"
                    >
                      {/* Date Box */}
                      <div
                        className={`bg-gradient-to-r ${monthColors[idx % monthColors.length]} rounded-xl p-2 text-white text-center min-w-14 shrink-0`}
                      >
                        <span className="text-xl font-bold block leading-none">
                          {holiday.published_at
                            ? new Date(holiday.published_at).getDate()
                            : "—"}
                        </span>
                        <span className="text-xs font-medium block mt-0.5">
                          {holiday.published_at
                            ? new Date(holiday.published_at).toLocaleDateString(
                                "en-IN",
                                { month: "short" },
                              )
                            : ""}
                        </span>
                      </div>

                      {/* Title */}
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 text-sm group-hover:text-blue-600 transition">
                          🎉 {holiday.title}
                        </p>
                        {holiday.content && (
                          <p className="text-gray-400 text-xs mt-0.5 line-clamp-1">
                            {holiday.content}
                          </p>
                        )}
                      </div>

                      {/* Arrow */}
                      <span className="text-blue-400 text-sm opacity-0 group-hover:opacity-100 transition">
                        View →
                      </span>
                    </div>
                  ))}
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
      <Modal holiday={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

export default HolidayPage;
