import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import nspl_logo from "../assets/NSPL_logo.jpeg"

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["Home", "/"],
    ["University Courses", "/universitycourses"],
    ["Training Course", "/training-course"],
    ["Job Oriented Course", "/job-oriented-course"],
    ["Placement", "/placement"],
    ["Contact Us", "/contact-us"],
  ];

  return (
    <nav className="relative bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="flex items-center justify-between h-18 sm:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={nspl_logo}
              alt="NSPL Logo"
              className="h-14 w-auto object-contain sm:h-20"
            />
          </Link>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 text-[16px] font-semibold">
            {links.map(([label, to]) => (
              <Link key={to} to={to} className="text-gray-900 transition hover:text-[#d32f2f]">
                {label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="rounded p-2 text-2xl text-gray-900 transition hover:bg-red-50 hover:text-[#d32f2f] lg:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="absolute inset-x-0 z-50 border-t border-gray-100 bg-white px-5 py-4 shadow-lg lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1">
            {links.map(([label, to]) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className="rounded px-4 py-3 font-semibold text-gray-900 transition hover:bg-red-50 hover:text-[#d32f2f]"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
