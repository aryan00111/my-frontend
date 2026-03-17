import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // ✅ Link import

// Balloons curved path
const balloons = [
  { size: 40, startX: 10, startY: 0, delay: 0 },
  { size: 50, startX: 70, startY: 0, delay: 1 },
  { size: 30, startX: 50, startY: 0, delay: 2 },
  { size: 35, startX: 30, startY: 0, delay: 3 },
  { size: 45, startX: 80, startY: 0, delay: 4 },
];

// Clouds moving (upper)
const clouds = [
  { size: 120, top: "5%", left: "0%", duration: 60 },
  { size: 90, top: "15%", left: "50%", duration: 50 },
];

// Mascots floating above kids image
const mascots = [
  { src: "/dino.png", size: 50, top: "60%", left: "20%", rotate: 0.2 },
  { src: "/owl.png", size: 40, top: "50%", left: "70%", rotate: -0.2 },
];

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-b from-pink-200 via-yellow-100 to-blue-200 overflow-hidden h-screen">
      {/* 🌥 Upper Clouds */}
      {clouds.map((cloud, i) => (
        <motion.img
          key={`top-${i}`}
          src="/cloud.png"
          alt="cloud"
          className="absolute opacity-60"
          style={{ width: cloud.size, top: cloud.top, left: cloud.left }}
          animate={{ x: ["-20%", "120%"] }}
          transition={{
            repeat: Infinity,
            duration: cloud.duration,
            ease: "linear",
          }}
        />
      ))}

      {/* 🎈 Balloons on curved path */}
      {balloons.map((balloon, i) => (
        <motion.div
          key={i}
          className="absolute bg-red-300 rounded-full"
          style={{
            width: balloon.size,
            height: balloon.size,
            left: `${balloon.startX}%`,
            bottom: `${balloon.startY}px`,
          }}
          animate={{ x: [0, 50, -30, 20], y: [0, -500, -450, -520] }}
          transition={{
            repeat: Infinity,
            duration: 15 + i * 2,
            delay: balloon.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 flex flex-col-reverse md:flex-row items-center gap-10 h-full">
        {/* LEFT TEXT */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1 z-10 text-center md:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-purple-700">
            Learn, Play & Grow
          </h1>
          <motion.p
            className="mt-6 text-lg text-gray-700"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            A joyful place where little minds explore big dreams. Join our
            colorful world of fun and learning!
          </motion.p>

          {/* ✅ Enroll Online Button */}
          <motion.div whileHover={{ scale: 1.1 }}>
            <Link
              to="/enroll"
              className="mt-8 inline-block px-12 py-4 rounded-full bg-white text-pink-500 font-bold border-4 border-dashed border-pink-300 hover:scale-110 hover:shadow-xl transition duration-300"
            >
              Enroll Online
            </Link>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE + Mascots */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1 relative z-10 w-full"
        >
          <img
            src="/kids1.png"
            alt="Happy Kids"
            className="w-full max-w-md md:max-w-lg mx-auto rounded-3xl object-contain h-[250px] md:h-auto"
          />

          {mascots.map((m, i) => (
            <motion.img
              key={i}
              src={m.src}
              alt="mascot"
              className="absolute z-20"
              style={{ width: m.size, top: m.top, left: m.left }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5 * m.rotate, 0],
                x: [0, 10, -10, 5],
              }}
              transition={{
                repeat: Infinity,
                duration: 4 + i,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* 🌊 + ☁ Bottom Wave + Cloud */}
      <div className="absolute bottom-0 left-0 w-full leading-none">
        <svg
          viewBox="0 0 1440 200"
          className="w-full h-28 md:h-40"
          preserveAspectRatio="none"
        >
          <path
            fill="#60a5fa"
            d="M0,96L80,106.7C160,117,320,139,480,144C640,149,800,139,960,117.3C1120,96,1280,64,1360,48L1440,32V200H0Z"
          />
        </svg>

        <svg
          viewBox="0 0 1440 200"
          className="w-full h-28 md:h-40 absolute bottom-0"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,128L60,133.3C120,139,240,149,360,154.7C480,160,600,160,720,144C840,128,960,96,1080,85.3C1200,75,1320,85,1380,90.7L1440,96V200H0Z"
          />
        </svg>
      </div>

      {/* ⬇ Scroll Indicator */}
      <motion.div
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      >
        <div className="w-6 h-6 border-4 border-purple-700 border-t-transparent rounded-full animate-spin-slow"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
