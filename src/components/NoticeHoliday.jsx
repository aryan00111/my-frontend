import React, { useState, useEffect } from "react";

const colorsNotice = [
  "from-pink-400 to-rose-500",
  "from-purple-400 to-purple-600",
  "from-red-400 to-red-600",
  "from-fuchsia-400 to-fuchsia-600",
  "from-rose-400 to-pink-600",
  "from-violet-400 to-violet-600",
];

const colorsAnnouncement = [
  "from-orange-400 to-orange-600",
  "from-yellow-400 to-yellow-600",
  "from-amber-400 to-amber-600",
  "from-lime-400 to-lime-600",
  "from-green-400 to-green-600",
  "from-teal-400 to-teal-600",
];

const colorsHoliday = [
  "from-blue-400 to-blue-600",
  "from-indigo-400 to-indigo-600",
  "from-cyan-400 to-cyan-600",
  "from-sky-400 to-sky-600",
  "from-blue-500 to-indigo-700",
  "from-violet-400 to-blue-600",
];

const Modal = ({ item, type, onClose }) => {
  if (!item) return null;
  const colors = {
    notice: {
      bg: "from-pink-500 to-rose-500",
      badge: "bg-pink-100 text-pink-700",
    },
    announcement: {
      bg: "from-orange-500 to-yellow-500",
      badge: "bg-orange-100 text-orange-700",
    },
    holiday: {
      bg: "from-blue-500 to-indigo-500",
      badge: "bg-blue-100 text-blue-700",
    },
  };
  const c = colors[type];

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
        <div className={`bg-gradient-to-r ${c.bg} p-6 text-white`}>
          <div className="flex justify-between items-start">
            <div className="flex-1 pr-4">
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full ${c.badge} mb-3 inline-block`}
              >
                {type === "notice"
                  ? "📢 Notice"
                  : type === "announcement"
                    ? "🔔 Announcement"
                    : "📅 Holiday"}
              </span>
              <h2 className="text-xl font-bold leading-tight">{item.title}</h2>
              {item.published_at && (
                <p className="text-white/80 text-sm mt-1">
                  📅{" "}
                  {new Date(item.published_at).toLocaleDateString("en-IN", {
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
          {item.content ? (
            <p className="text-gray-700 leading-relaxed text-sm">
              {item.content}
            </p>
          ) : (
            <p className="text-gray-400 text-sm italic">
              No additional details available.
            </p>
          )}
          {item.expires_at && (
            <div className="mt-4 bg-red-50 rounded-xl p-3 text-sm text-red-600">
              ⏰ Expires:{" "}
              <strong>
                {new Date(item.expires_at).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </strong>
            </div>
          )}
          {item.attachment && (
            <a
              href={`/storage/${item.attachment}`}
              target="_blank"
              rel="noreferrer"
              className="w-full mt-4 bg-red-500 text-white py-3 rounded-xl font-semibold text-sm hover:bg-red-600 transition flex items-center justify-center gap-2"
            >
              📄 View / Download PDF
            </a>
          )}
          {item.image && (
            <div className="mt-4">
              <img
                src={`/storage/${item.image}`}
                alt={item.title}
                className="w-full rounded-xl object-contain max-h-64 border"
              />
            </div>
          )}
          <button
            onClick={onClose}
            className={`w-full mt-3 bg-gradient-to-r ${c.bg} text-white py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// Reusable row — same style as holiday calendar
const ItemRow = ({ item, index, colors, emoji, onClick }) => {
  const color = colors[index % colors.length];
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition cursor-pointer group border-b last:border-0"
    >
      {/* Date Box */}
      <div
        className={`bg-gradient-to-r ${color} rounded-xl p-2 text-white text-center min-w-14 shrink-0`}
      >
        <span className="text-xl font-bold block leading-none">
          {item.published_at ? new Date(item.published_at).getDate() : "—"}
        </span>
        <span className="text-xs font-medium block mt-0.5">
          {item.published_at
            ? new Date(item.published_at).toLocaleDateString("en-IN", {
                month: "short",
              })
            : ""}
        </span>
      </div>

      {/* Title */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition truncate">
          {emoji} {item.title}
        </p>
        {item.content && (
          <p className="text-gray-400 text-xs mt-0.5 line-clamp-1">
            {item.content}
          </p>
        )}
        {item.attachment && (
          <span className="text-red-400 text-xs">📄 PDF Attached</span>
        )}
      </div>
    </div>
  );
};

const NoticeHoliday = () => {
  const [notices, setNotices] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [selected, setSelected] = useState(null);
  const [selectedType, setSelectedType] = useState(null);

  useEffect(() => {
    fetch("/api/public/notices")
      .then((r) => r.json())
      .then((data) => setNotices(data.data || []))
      .catch(() => {});

    fetch("/api/public/announcements")
      .then((r) => r.json())
      .then((data) => setAnnouncements(data.data || []))
      .catch(() => {});
  }, []);

  const holidays = notices.filter((n) => n.type === "holiday");
  const generalNotices = notices.filter((n) => n.type !== "holiday");

  const openModal = (item, type) => {
    setSelected(item);
    setSelectedType(type);
  };
  const closeModal = () => {
    setSelected(null);
    setSelectedType(null);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 space-y-10">
        {/* Announcements Ticker */}
        {announcements.length > 0 && (
          <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl px-6 py-4 flex items-center gap-4 shadow-lg overflow-hidden">
            <span className="bg-white text-orange-500 font-bold text-xs px-3 py-1.5 rounded-full shrink-0 shadow">
              📢 ANNOUNCEMENT
            </span>
            <div className="overflow-hidden flex-1">
              <div className="flex gap-10 animate-marquee whitespace-nowrap">
                {[...announcements, ...announcements].map((a, i) => (
                  <span
                    key={i}
                    className="text-white font-medium text-sm cursor-pointer hover:text-yellow-100"
                    onClick={() => openModal(a, "announcement")}
                  >
                    🔔 {a.title}
                    {a.published_at && (
                      <span className="text-yellow-100 text-xs ml-2">
                        —{" "}
                        {new Date(a.published_at).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                        })}
                      </span>
                    )}
                    <span className="mx-6 text-yellow-200">•</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3 Column Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Latest Notices */}
          <div className="bg-white rounded-3xl shadow-xl border overflow-hidden">
            <div className="bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-4">
              <h2 className="text-xl font-bold text-white">
                📢 Latest Notices
              </h2>
              <p className="text-pink-100 text-xs mt-0.5">
                Click to read full notice
              </p>
            </div>
            <div className="h-64 overflow-y-auto">
              {generalNotices.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-8">
                  No notices available
                </p>
              ) : (
                generalNotices.map((notice, i) => (
                  <ItemRow
                    key={notice.id}
                    item={notice}
                    index={i}
                    colors={colorsNotice}
                    emoji="📢"
                    onClick={() => openModal(notice, "notice")}
                  />
                ))
              )}
            </div>
          </div>

          {/* Announcements */}
          <div className="bg-white rounded-3xl shadow-xl border overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500 to-yellow-500 px-6 py-4">
              <h2 className="text-xl font-bold text-white">🔔 Announcements</h2>
              <p className="text-orange-100 text-xs mt-0.5">
                Click to read full announcement
              </p>
            </div>
            <div className="h-64 overflow-y-auto">
              {announcements.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-8">
                  No announcements
                </p>
              ) : (
                announcements.map((a, i) => (
                  <ItemRow
                    key={a.id}
                    item={a}
                    index={i}
                    colors={colorsAnnouncement}
                    emoji="🔔"
                    onClick={() => openModal(a, "announcement")}
                  />
                ))
              )}
            </div>
          </div>

          {/* Holiday Calendar */}
          <div className="bg-white rounded-3xl shadow-xl border overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 px-6 py-4">
              <h2 className="text-xl font-bold text-white">
                📅 Holiday Calendar
              </h2>
              <p className="text-blue-100 text-xs mt-0.5">
                Click to see details
              </p>
            </div>
            <div className="h-64 overflow-y-auto">
              {holidays.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-8">
                  No holidays listed
                </p>
              ) : (
                holidays.map((holiday, i) => (
                  <ItemRow
                    key={holiday.id}
                    item={holiday}
                    index={i}
                    colors={colorsHoliday}
                    emoji="🎉"
                    onClick={() => openModal(holiday, "holiday")}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal item={selected} type={selectedType} onClose={closeModal} />
    </section>
  );
};

export default NoticeHoliday;
