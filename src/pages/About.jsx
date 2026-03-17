import React from "react";

const About = () => {
  return (
    <div className="bg-gray-50">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          About Our School
        </h1>
        <p className="max-w-2xl mx-auto text-lg opacity-90">
          Shaping young minds with quality education, discipline and innovation.
        </p>
      </section>

      {/* ABOUT SCHOOL */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="/school.jpeg" // ✅ Public folder image
          alt="school"
          className="rounded-2xl shadow-lg"
        />

        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Who We Are</h2>
          <p className="text-gray-600 mb-4">
            Our school is committed to providing quality education and nurturing
            students with strong moral values. We focus on academic excellence,
            sports, and overall personality development.
          </p>
          <p className="text-gray-600">
            With experienced teachers and modern facilities, we prepare students
            for a successful future.
          </p>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div className="bg-blue-50 p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold text-blue-600 mb-3">
              🎯 Our Vision
            </h3>
            <p className="text-gray-600">
              To empower students with knowledge, skills, and values that enable
              them to become responsible global citizens.
            </p>
          </div>

          <div className="bg-indigo-50 p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold text-indigo-600 mb-3">
              🚀 Our Mission
            </h3>
            <p className="text-gray-600">
              To provide a safe, supportive and inspiring environment where
              students can achieve their highest potential.
            </p>
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">Our Facilities</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h4 className="text-xl font-semibold mb-2">
                🏫 Smart Classrooms
              </h4>
              <p className="text-gray-600">
                Digital learning environment with modern teaching tools.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h4 className="text-xl font-semibold mb-2">📚 Library</h4>
              <p className="text-gray-600">
                Well-stocked library to enhance knowledge and reading habits.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h4 className="text-xl font-semibold mb-2">⚽ Sports Ground</h4>
              <p className="text-gray-600">
                Large playground for physical development and activities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPAL MESSAGE */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Principal's Message</h2>
          <p className="text-gray-600 italic">
            "Education is not just about books, it is about building character,
            confidence and creativity. Our school is dedicated to guiding
            students towards excellence in every field."
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
