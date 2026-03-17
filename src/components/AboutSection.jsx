import React from "react";
import CountUp from "react-countup";
import { Link } from "react-router-dom"; // ✅ Add Link

const AboutSection = () => {
  return (
    <section className="relative bg-[#f8f9fc] py-24 px-6 overflow-hidden">
      {/* ===== Decorative Animations ===== */}
      <img
        src="/cloud.png"
        alt="cloud"
        className="absolute top-10 right-0 w-32 opacity-70 animate-cloudMove"
      />
      <img
        src="/balloons.png"
        alt="balloons"
        className="absolute top-1/3 right-10 w-24 opacity-80 animate-float"
      />
      <img
        src="/pencil.png"
        alt="pencil"
        className="absolute left-5 top-1/2 w-16 opacity-60 rotate-12"
      />
      <img
        src="/star.png"
        alt="star"
        className="absolute bottom-32 right-1/4 w-10 opacity-60 animate-pulse"
      />

      {/* ===== Main Content ===== */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Image */}
        <div className="rounded-3xl overflow-hidden shadow-2xl">
          <img
            src="/kids2.jpg"
            alt="Happy Kids"
            className="w-full h-full object-cover hover:scale-105 transition duration-700"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Why Early <br />
            <span className="text-blue-600">Education Matters</span>
          </h2>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            Look into the eyes of a young child and see the sparkle and wonder.
            Develop these passions and watch the adult bloom into someone
            special. At Littledino Center, we build strong foundations for
            amazing futures.
          </p>

          {/* ✅ Updated Read More Button */}
          <Link
            to="/earlyeducation" // 🟢 Link to EarlyEducation page
            className="mt-8 inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 transition duration-300"
          >
            Read More
          </Link>
        </div>
      </div>

      {/* ===== Stats Section ===== */}
      <div className="mt-28 bg-gradient-to-r from-blue-600 to-sky-500 text-white py-20 rounded-[80px] relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <h3 className="text-5xl font-bold">
              <CountUp end={15} duration={3} />+
            </h3>
            <p className="mt-3 text-lg">Total Groups</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold">
              <CountUp end={32} duration={3} />+
            </h3>
            <p className="mt-3 text-lg">Qualified Teachers</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold">
              <CountUp end={10} duration={3} />+
            </h3>
            <p className="mt-3 text-lg">Years of Experience</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold">
              <CountUp end={255} duration={3} />+
            </h3>
            <p className="mt-3 text-lg">Students Enrolled</p>
          </div>
        </div>
      </div>

      {/* ===== Custom Animations ===== */}
      <style>
        {`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        @keyframes cloudMove {
          0% { transform: translateX(0); }
          50% { transform: translateX(-40px); }
          100% { transform: translateX(0); }
        }

        .animate-cloudMove {
          animation: cloudMove 8s ease-in-out infinite;
        }
        `}
      </style>
    </section>
  );
};

export default AboutSection;
