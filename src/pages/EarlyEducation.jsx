import React from "react";

const EarlyEducation = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-yellow-400 via-pink-300 to-purple-500 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Why Early Education Matters
        </h1>
        <p className="max-w-2xl mx-auto text-lg opacity-90">
          Early childhood education lays the foundation for lifelong learning,
          growth, and success.
        </p>
      </section>

      {/* BENEFITS SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10 text-center">
        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <img
            src="/early-learning.webp"
            alt="Learning"
            className="mx-auto mb-4 w-32 h-32 object-cover rounded-full"
          />
          <h3 className="text-xl font-semibold mb-2">Cognitive Development</h3>
          <p className="text-gray-600">
            Stimulates brain growth and helps children develop critical thinking
            skills early.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <img
            src="/social-skills.jpg"
            alt="Social Skills"
            className="mx-auto mb-4 w-32 h-32 object-cover rounded-full"
          />
          <h3 className="text-xl font-semibold mb-2">Social Skills</h3>
          <p className="text-gray-600">
            Encourages teamwork, empathy, and communication through group
            activities and play.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <img
            src="/creativity.jpg"
            alt="Creativity"
            className="mx-auto mb-4 w-32 h-32 object-cover rounded-full"
          />
          <h3 className="text-xl font-semibold mb-2">Creativity & Curiosity</h3>
          <p className="text-gray-600">
            Fosters imagination, problem-solving, and a love for learning from
            an early age.
          </p>
        </div>
      </section>

      {/* DETAILED INFO */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-gray-700">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Key Reasons Early Education is Essential
        </h2>
        <ul className="list-disc list-inside space-y-4 text-lg">
          <li>
            <strong>Strong Foundation:</strong> Children develop basic literacy,
            numeracy, and social skills early on.
          </li>
          <li>
            <strong>Boosts Confidence:</strong> Early exposure to learning
            environments builds independence and self-esteem.
          </li>
          <li>
            <strong>Encourages Lifelong Learning:</strong> Kids who start early
            enjoy learning and adapt easily to school routines.
          </li>
          <li>
            <strong>Health & Well-being:</strong> Incorporates structured play
            and physical activity to promote a healthy lifestyle.
          </li>
          <li>
            <strong>Parental Engagement:</strong> Encourages parents to actively
            participate in child development from the beginning.
          </li>
        </ul>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-gradient-to-r from-pink-300 via-pink-400 to-pink-300 text-white py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Enroll Your Child Today!
        </h2>
        <p className="text-lg mb-6">
          Give your child the best start in life with our early education
          program.
        </p>
        <a
          href="/enroll"
          className="inline-block px-12 py-4 rounded-full bg-white text-pink-500 font-bold border-4 border-dashed border-pink-300 hover:scale-105 hover:shadow-xl transition duration-300"
        >
          Enroll Now
        </a>
      </section>
    </div>
  );
};

export default EarlyEducation;
