import React from "react";
import { Link } from "react-router-dom";

const EnrollCTA = () => {
  return (
    <section className="relative text-center text-white bg-gradient-to-r from-pink-300 via-pink-400 to-pink-300 pt-32 pb-32 overflow-hidden">
      {/* TOP WAVE */}
      <div className="absolute top-0 left-0 w-full leading-none">
        <svg
          viewBox="0 0 1440 320"
          className="w-full h-40 block"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,160L60,149.3C120,139,240,117,360,122.7C480,128,600,160,720,176C840,192,960,192,1080,176C1200,160,1320,128,1380,112L1440,96L1440,0L0,0Z"
          />
        </svg>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="mb-6 animate-float flex justify-center">
          <img
            src="/dino.png"
            alt="Dino"
            className="w-24 md:w-32 drop-shadow-xl"
          />
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold">
          Enroll Your Child Now! Call Us
        </h2>

        <h3 className="text-4xl md:text-6xl font-black mt-6 animate-softGlow">
          +1 888 561 795 1
        </h3>

        <p className="mt-4 text-lg">or</p>

        {/* Changed button to Link */}
        <Link
          to="/enroll"
          className="mt-8 inline-block px-12 py-4 rounded-full bg-white text-pink-500 font-bold border-4 border-dashed border-pink-300 hover:scale-110 hover:shadow-xl transition duration-300"
        >
          Enroll Online
        </Link>
      </div>

      {/* BOTTOM WAVE */}
      <div className="absolute bottom-0 left-0 w-full leading-none">
        <svg
          viewBox="0 0 1440 320"
          className="w-full h-40 block"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,224L60,208C120,192,240,160,360,144C480,128,600,128,720,144C840,160,960,192,1080,197.3C1200,203,1320,181,1380,170.7L1440,160L1440,320L0,320Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default EnrollCTA;
