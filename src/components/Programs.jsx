import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const Courses = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  const sliderRef = useRef(null);

  useEffect(() => {
    fetch("/api/public/programs")
      .then((r) => r.json())
      .then((data) => {
        setPrograms(data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Auto Slide

  useEffect(() => {
    const interval = setInterval(() => {
      if (sliderRef.current) {
        sliderRef.current.scrollBy({
          left: 280,
          behavior: "smooth",
        });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -280,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 280,
      behavior: "smooth",
    });
  };

  if (loading)
    return (
      <div className="min-h-screen bg-sky-50 flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading programs...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-sky-50 py-20 px-6">
      {/* Heading */}

      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 leading-snug">
          <span className="block bg-pink-200 px-4 py-2 rounded-md w-fit mx-auto">
            Discover Our
          </span>

          <span className="block bg-yellow-200 px-4 py-2 rounded-md w-fit mx-auto mt-3">
            Educational Programs
          </span>
        </h1>

        <p className="text-gray-500 mt-4">
          Explore the programs we offer for your child's bright future
        </p>
      </div>

      {/* Programs */}

      {programs.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-3">🎓</p>
          <p className="text-gray-400">No programs available yet</p>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto relative overflow-hidden">
          {/* Left Arrow */}

          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-xl rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-100 z-10"
          >
            ◀
          </button>

          {/* Slider */}

          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-scroll scroll-smooth scrollbar-hide px-10 pb-4"
          >
            {programs.map((program) => (
              <div
                key={program.id}
                className="min-w-[260px] h-[340px] bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition flex flex-col"
              >
                {/* Image */}

                <div className="w-full h-40 overflow-hidden bg-purple-50">
                  {program.image ? (
                    <img
                      src={`/storage/${program.image}`}
                      alt={program.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center text-5xl">
                      🎓
                    </div>
                  )}
                </div>

                {/* Content */}

                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {program.title}
                  </h3>

                  {program.age_range && (
                    <p className="text-blue-500 text-sm mt-1">
                      👶 Age: {program.age_range}
                    </p>
                  )}

                  <p className="text-gray-600 mt-2 text-sm line-clamp-3 min-h-[60px]">
                    {program.description || ""}
                  </p>

                  <Link
                    to="/enroll"
                    className="mt-auto bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600 text-center"
                  >
                    Enroll Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}

          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-xl rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-100 z-10"
          >
            ▶
          </button>
        </div>
      )}
    </div>
  );
};

export default Courses;
