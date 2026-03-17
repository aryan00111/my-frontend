import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const GallerySection = () => {
  const [images, setImages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch("/api/public/gallery?per_page=6")
      .then((r) => r.json())
      .then((data) => setImages(data.data || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (images.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images]);

  return (
    <section className="relative bg-[#f6f1ea] py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-16">
          <h2 className="text-4xl font-extrabold text-[#0d2c54] relative inline-block">
            Our Photo Gallery
            <span className="absolute left-0 bottom-1 w-full h-3 bg-pink-200 -z-10 rounded"></span>
          </h2>
          <Link
            to="/gallery"
            className="bg-yellow-400 text-white px-6 py-2 rounded-full border-2 border-dashed border-white shadow-md hover:scale-105 transition"
          >
            View More
          </Link>
        </div>
        {images.length === 0 ? (
          <p className="text-center text-gray-400">No images available</p>
        ) : (
          <div className="columns-2 md:columns-3 gap-6 space-y-6">
            {images.map((img, i) => (
              <div
                key={img.id}
                className={`overflow-hidden rounded-3xl shadow-lg cursor-pointer transform transition duration-500 hover:scale-105 ${i === index ? "ring-4 ring-yellow-400" : ""}`}
                onClick={() => setSelected(img)}
              >
                <img
                  src={`/storage/${img.image}`}
                  alt={img.title}
                  className="w-full object-cover"
                />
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
          <img
            src={`/storage/${selected.image}`}
            alt={selected.title}
            className="max-w-[90%] max-h-[80%] rounded-3xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
