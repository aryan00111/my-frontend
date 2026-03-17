import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navItems = ["Home", "About", "Pages", "Blog", "Contacts"];

const pageDropdown = [
  { label: "🖼️ Gallery", path: "/gallery" },
  { label: "📋 Latest Notice", path: "/notices" },
  { label: "📅 Holiday Calendar", path: "/holidays" },
  { label: "📝 Admission", path: "/enroll" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);

  const isActive = (path) => location.pathname === path;

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="relative bg-sky-100 sticky top-0 z-50 shadow-md">
      {/* Clouds */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.img
          src="/cloud.png"
          className="absolute top-2 left-0 w-40 opacity-60"
          animate={{ x: ["-10%", "110%"] }}
          transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
        />
        <motion.img
          src="/cloud.png"
          className="absolute top-10 left-0 w-28 opacity-50"
          animate={{ x: ["-20%", "120%"] }}
          transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center relative z-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" className="w-10" alt="logo" />
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-bold text-pink-500 leading-tight cursor-pointer">
              Sanskar <span className="text-blue-500">Public</span>
              <span className="text-red-500"> School</span>
            </h1>
            <p className="text-xs md:text-sm text-purple-700">
              Excellence in Education
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4 md:gap-6">
          {navItems.map((item) => (
            <div
              key={item}
              className="relative"
              ref={item === "Pages" ? dropdownRef : null}
            >
              {item !== "Pages" ? (
                <Link
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className={`cursor-pointer rounded-md px-3 py-2 transition-colors font-semibold ${
                    isActive(item === "Home" ? "/" : `/${item.toLowerCase()}`)
                      ? "bg-yellow-200 text-gray-900"
                      : "text-gray-800 hover:bg-yellow-100 hover:text-gray-900"
                  }`}
                >
                  {item}
                </Link>
              ) : (
                <>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={`cursor-pointer rounded-md px-3 py-2 transition-colors font-semibold flex items-center gap-1 ${
                      dropdownOpen
                        ? "bg-yellow-200 text-gray-900"
                        : "text-gray-800 hover:bg-yellow-100 hover:text-gray-900"
                    }`}
                  >
                    Pages
                    <span
                      className={`text-xs transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                    >
                      ▼
                    </span>
                  </button>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-2 bg-white shadow-xl rounded-2xl overflow-hidden min-w-[180px] border border-gray-100">
                      {pageDropdown.map((page) => (
                        <Link
                          key={page.path}
                          to={page.path}
                          onClick={() => setDropdownOpen(false)}
                          className={`flex items-center gap-2 px-5 py-3 hover:bg-yellow-50 font-medium text-sm border-b last:border-0 border-gray-50 transition-colors ${
                            isActive(page.path)
                              ? "bg-yellow-100 text-gray-900"
                              : "text-gray-700"
                          }`}
                        >
                          {page.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}

          {/* Login Button */}
          <a
            href="http://127.0.0.1:8000/login"
            className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-600 transition shadow"
          >
            🔐 Login
          </a>

          {/* Enroll Now Button */}
          <Link
            to="/enroll"
            className="bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-pink-600 transition shadow"
          >
            📝 Enroll Now
          </Link>
        </div>

        {/* Mobile Button */}
        <div className="md:hidden z-10">
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-xl absolute top-full left-0 w-full z-20">
          {navItems.map((item) =>
            item !== "Pages" ? (
              <Link
                key={item}
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className={`block text-lg font-semibold border-b border-gray-200 py-3 px-6 ${
                  isActive(item === "Home" ? "/" : `/${item.toLowerCase()}`)
                    ? "bg-yellow-200 text-gray-900"
                    : "text-gray-800 hover:bg-yellow-100"
                }`}
              >
                {item}
              </Link>
            ) : (
              <div key="pages">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="w-full text-left text-lg font-semibold border-b border-gray-200 py-3 px-6 flex justify-between items-center"
                >
                  Pages
                  <span
                    className={`text-xs transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                  >
                    ▼
                  </span>
                </button>
                {dropdownOpen &&
                  pageDropdown.map((page) => (
                    <Link
                      key={page.path}
                      to={page.path}
                      onClick={() => {
                        setDropdownOpen(false);
                        setMobileOpen(false);
                      }}
                      className={`block text-sm border-b py-3 px-10 font-medium ${
                        isActive(page.path)
                          ? "bg-yellow-100 text-gray-900"
                          : "text-gray-600 hover:bg-yellow-50"
                      }`}
                    >
                      {page.label}
                    </Link>
                  ))}
              </div>
            ),
          )}

          {/* Mobile Login */}
          <a
            href="http://127.0.0.1:8000/login"
            className="block text-lg font-semibold border-b border-gray-200 py-3 px-6 text-blue-600 hover:bg-blue-50"
            onClick={() => setMobileOpen(false)}
          >
            🔐 Login
          </a>

          {/* Mobile Enroll Now */}
          <Link
            to="/enroll"
            onClick={() => setMobileOpen(false)}
            className="block text-lg font-semibold border-b border-gray-200 py-3 px-6 text-pink-600 hover:bg-pink-50"
          >
            📝 Enroll Now
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
