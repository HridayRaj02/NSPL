import { FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import nspl_logo from "../assets/NSPL_logo.jpeg"

function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={nspl_logo}
              alt="NSPL Logo"
              className="h-20 w-auto object-contain"
            />
          </Link>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 text-[16px] font-semibold">
            <Link
              to="/"
              className="text-[#d32f2f] hover:text-[#d32f2f] transition"
            >
              Home
            </Link>

            <Link
              to="/universitycourses"
              className="text-gray-900 hover:text-[#d32f2f] transition"
            >
              University Courses
            </Link>
                      
            <Link
              to="/training-course"
              className="text-gray-900 hover:text-[#d32f2f] transition"
            >
              Training Course
            </Link>

            <Link
              to="/job-oriented-course"
              className="text-gray-900 hover:text-[#d32f2f] transition"
            >
              Job Oriented Course
            </Link>

            <Link
              to="/placement"
              className="text-gray-900 hover:text-[#d32f2f] transition"
            >
              Placement
            </Link>

            <Link
              to="/contact-us"
              className="text-gray-900 hover:text-[#d32f2f] transition"
            >
              Contact Us
            </Link>

            <button className="flex items-center gap-2 text-gray-900 hover:text-[#d32f2f] transition">
              About
              <FaChevronDown className="text-xs mt-1" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-3xl">☰</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
