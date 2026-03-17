import React from "react";

const services = [
  { icon: "🎨", title: "Art Classes" },
  { icon: "🏆", title: "Languages" },
  { icon: "🧩", title: "Special Education" },
  { icon: "📚", title: "Libraries" },
  { icon: "🏤", title: "Sports infrastructure" },
  { icon: "🎓", title: "Smart classrooms" },
];

const pastelColors = [
  "bg-pink-100",
  "bg-blue-100",
  "bg-yellow-100",
  "bg-green-100",
  "bg-purple-100",
  "bg-orange-100",
];

const WhatWeOffer = () => {
  return (
    <section className="relative py-3 px-6 bg-gradient-to-br from-[#f9fbff] to-[#eef2ff] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold text-[#0d2c54] inline-block relative">
            What We Offer
            <span className="absolute left-0 bottom-1 w-full h-2 bg-pink-200 -z-10 rounded"></span>
          </h2>
        </div>

        {/* GRID 6 Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {services.map((item, index) => {
            const color = pastelColors[index % pastelColors.length];

            return (
              <div
                key={index}
                className={`
                  relative p-5 rounded-2xl 
                  backdrop-blur-md bg-white/40 
                  border border-white/30
                  shadow-lg
                  hover:shadow-2xl
                  hover:border-blue-300
                  transition-all duration-300
                  text-center group
                `}
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-r from-blue-200/20 to-pink-200/20 blur-xl"></div>

                {/* Icon */}
                <div
                  className={`
                    ${color}
                    text-3xl mb-3 
                    w-14 h-14 mx-auto 
                    flex items-center justify-center 
                    rounded-xl
                    group-hover:animate-bounce
                    transition
                  `}
                >
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="text-sm font-semibold text-[#0d2c54] relative z-10">
                  {item.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;
