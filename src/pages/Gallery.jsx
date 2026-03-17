import React, { useState, useEffect } from "react";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");

  const categories = [
    "general",
    "events",
    "sports",
    "academic",
    "cultural",
    "infrastructure",
  ];

  useEffect(() => {
    const url = category
      ? `/api/public/gallery?category=${category}&per_page=20`
      : `/api/public/gallery?per_page=20`;
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        setImages(data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [category]);

  return (
    <section className="relative bg-[#f6f1ea] py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h2 className="text-4xl font-extrabold text-[#0d2c54] relative inline-block mb-6">
            Our Photo Gallery
            <span className="absolute left-0 bottom-1 w-full h-3 bg-pink-200 -z-10 rounded"></span>
          </h2>
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => setCategory("")}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${!category ? "bg-yellow-400 text-white" : "bg-white text-gray-600 shadow hover:bg-yellow-100"}`}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition ${category === c ? "bg-yellow-400 text-white" : "bg-white text-gray-600 shadow hover:bg-yellow-100"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        {loading ? (
          <p className="text-center text-gray-400 py-16">Loading gallery...</p>
        ) : images.length === 0 ? (
          <p className="text-center text-gray-400 py-16">No images found</p>
        ) : (
          <div className="columns-2 md:columns-3 gap-6 space-y-6">
            {images.map((img) => (
              <div
                key={img.id}
                className="overflow-hidden rounded-3xl shadow-lg cursor-pointer transform transition duration-500 hover:scale-105"
                onClick={() => setSelected(img)}
              >
                <img
                  src={`/storage/${img.image}`}
                  alt={img.title}
                  className="w-full object-cover"
                />
                <div className="p-3 bg-white">
                  <p className="text-sm font-medium text-gray-700">
                    {img.title}
                  </p>
                  <span className="text-xs text-gray-400 capitalize">
                    {img.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {selected && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <div className="text-center">
            <img
              src={`/storage/${selected.image}`}
              alt={selected.title}
              className="max-w-[90%] max-h-[75vh] rounded-3xl shadow-2xl"
            />
            <p className="text-white mt-3 font-medium">{selected.title}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
