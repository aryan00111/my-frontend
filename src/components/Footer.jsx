import React from "react";
import { FaFacebookF, FaPinterestP, FaTwitter } from "react-icons/fa";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";

const Footer = () => {
  const [footerImages, setFooterImages] = React.useState([]);

  React.useEffect(() => {
    fetch("/api/public/gallery?per_page=6")
      .then((r) => r.json())
      .then((data) => setFooterImages(data.data || []))
      .catch(() => {});
  }, []);

  return (
    <footer className="relative bg-[#2f3e75] text-white pt-20 pb-10 px-6 overflow-hidden">
      {/* Main Grid */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        {/* Column 1 - Logo + About */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="/logo.png" alt="logo" className="w-12" />
            <h2 className="text-1xl font-bold">Sanskar Public School</h2>
          </div>

          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            Come visit The Little Dino Center for yourself so you can tour the
            rooms and meet some of our educators. We offer high Quality early
            education.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            <div className="bg-[#4aa3df] p-3 rounded-full hover:scale-110 transition">
              <FaTwitter />
            </div>
            <div className="bg-[#3b5998] p-3 rounded-full hover:scale-110 transition">
              <FaFacebookF />
            </div>
            <div className="bg-[#e60023] p-3 rounded-full hover:scale-110 transition">
              <FaPinterestP />
            </div>
          </div>
        </div>

        {/* Column 2 - Contacts */}
        <div>
          <h3 className="text-xl font-bold mb-6">Our Contacts</h3>

          <div className="space-y-4 text-sm text-gray-300">
            <div className="flex gap-3 items-start">
              <FiMapPin className="text-pink-400 mt-1" />
              <p>
                27 Division St, New York,
                <br />
                NY 10002, USA
              </p>
            </div>

            <div className="flex gap-3 items-start">
              <FiPhone className="text-yellow-400 mt-1" />
              <p>
                +1 (888) 561 795 1<br />
                +1 (888) 561 795 2
              </p>
            </div>

            <div className="flex gap-3 items-start">
              <FiMail className="text-green-400 mt-1" />
              <p>
                littledino@mail.com
                <br />
                dinoinfo@mail.com
              </p>
            </div>
          </div>
        </div>

        {/* Column 3 - Gallery */}
        <div>
          <h3 className="text-xl font-bold mb-6">Our Gallery</h3>

          <div className="grid grid-cols-3 gap-3">
            {footerImages.length === 0
              ? [1, 2, 3, 4, 5, 6].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl bg-white/10 w-full h-20"
                  />
                ))
              : footerImages.map((img) => (
                  <img
                    key={img.id}
                    src={`/storage/${img.image}`}
                    alt={img.title}
                    className="rounded-xl object-cover w-full h-20 hover:scale-105 transition"
                  />
                ))}
          </div>
        </div>

        {/* Column 4 - Open Hours */}
        <div>
          <h3 className="text-xl font-bold mb-6">Open Hours</h3>

          <div className="bg-[#3ea7c7] p-6 rounded-3xl text-sm space-y-4 shadow-xl">
            <div className="flex justify-between border-b pb-2">
              <span>Mon – Fri</span>
              <span>8 am – 7pm</span>
            </div>

            <div className="flex justify-between border-b pb-2">
              <span>Saturday</span>
              <span>9 am – 4pm</span>
            </div>

            <div className="flex justify-between ">
              <span>Sunday</span>
              <span>Closed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave Area */}
      <div className="mt-16 border-t border-white/20 pt-6 text-center text-gray-300 text-sm">
        Copyright © 2026 Sanskarpublicschool. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
