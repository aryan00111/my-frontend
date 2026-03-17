import React, { useEffect } from "react";

const ActivitiesSection = () => {
  // Parallax Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      const bg = document.getElementById("parallax-bg");
      if (bg) {
        bg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden">
      {/* Background Image with Parallax */}
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/kidsbg.jpeg"
          alt="kids"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>
      </div>

      {/* Glass Floating Card */}
      <div className="relative max-w-4xl w-full bg-white/70 backdrop-blur-xl rounded-3xl p-12 shadow-2xl animate-[floatCard_6s_ease-in-out_infinite] z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#0d2c54] leading-tight mb-6">
          <span className="relative inline-block">
            We Provide the
            <span className="absolute left-0 bottom-1 w-full h-3 bg-pink-200 -z-10 rounded"></span>
          </span>
          <br />
          <span className="relative inline-block mt-2">
            Main Kids Activites
            <span className="absolute left-0 bottom-1 w-full h-3 bg-yellow-200 -z-10 rounded"></span>
          </span>
        </h2>

        <p className="text-gray-600 mb-8 text-lg">
          Our programs focus on each child’s development in social-emotional
          growth, gross and fine motor skills, language and literacy,
          mathematics.
        </p>

        {/* Animated List */}
        <ul className="space-y-5 text-lg font-semibold text-[#0d2c54]">
          {[
            "Outdoor Games",
            "Sport Activites",
            "Table/Floor Toys",
            "Water Games",
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-3 group">
              <span className="inline-block animate-[pencilBounce_2s_ease-in-out_infinite] group-hover:rotate-12 transition">
                ✏️
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Dino Letters Bounce */}
      <div className="absolute bottom-16 flex gap-4 z-10">
        {["S", "a", "n", "S", "k", "a", "r"].map((letter, i) => (
          <div
            key={i}
            className="w-10 h-14 flex items-center justify-center text-white text-3xl font-bold rounded-xl shadow-md"
            style={{
              backgroundColor: [
                "#f9a8d4",
                "#7dd3fc",
                "#fde047",
                "#f9a8d4",
                "#86efac",
                "#fde047",
                "#f9a8d4",
              ][i],
              animation: `bounceLetters 1.5s ease-in-out ${i * 0.2}s infinite`,
            }}
          >
            {letter}
          </div>
        ))}
      </div>

      {/* Floating Cloud */}
      <div className="absolute bottom-10 left-10 w-32 opacity-80 animate-[floatCloud_8s_ease-in-out_infinite] z-10">
        <img src="/cloud.png" alt="cloud" />
      </div>

      {/* Custom Animations */}
      <style>
        {`
          @keyframes floatCard {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
          }

          @keyframes pencilBounce {
            0%,100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
          }

          @keyframes bounceLetters {
            0%,100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }

          @keyframes floatCloud {
            0% { transform: translateX(0px); }
            50% { transform: translateX(40px); }
            100% { transform: translateX(0px); }
          }
        `}
      </style>
    </section>
  );
};

export default ActivitiesSection;
