import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#333333] text-white">
      <div className="max-w-7xl mx-auto px-5 py-12 sm:px-6 sm:py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">
          {/* Contact */}
          <div>
            <h2 className="mb-6 text-2xl font-bold sm:mb-8 sm:text-3xl">Contact Us</h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-xl mt-1 shrink-0" />
                <p className="text-base leading-relaxed text-gray-200 sm:text-lg">
                  C-35, Hansa Tower,
                  <br />
                  Lal Kothi Shopping
                  <br />
                  Centre, Tonk Road, Jaipur - 302015
                </p>
              </div>

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-xl" />
                <p className="text-base text-gray-200 sm:text-lg">+91 97834 60800</p>
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-xl" />
                <p className="break-all text-base text-gray-200 sm:text-lg">neurosharp@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="mb-6 text-2xl font-bold sm:mb-8 sm:text-3xl">Quick Links</h2>

            <ul className="space-y-4 text-base text-gray-200 sm:text-lg">
              <li>
                <Link to="/" className="hover:text-red-500">
                  • Home
                </Link>
              </li>

              <li>
                <Link to="/blog" className="hover:text-red-500">
                  • Blog
                </Link>
              </li>

              <li>
                <Link to="/placement" className="hover:text-red-500">
                  • Placement
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-red-500">
                  • About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h2 className="mb-6 text-2xl font-bold sm:mb-8 sm:text-3xl">Courses</h2>

            <ul className="space-y-4 text-base text-gray-200 sm:text-lg">
              <li>
                <Link to="/job-oriented-course" className="hover:text-red-500">
                  • Job Oriented Course
                </Link>
              </li>

              <li>
                <Link to="/training-course" className="hover:text-red-500">
                  • Training Course
                </Link>
              </li>

              <li>
                <Link to="/diploma-course" className="hover:text-red-500">
                  • Diploma Courses
                </Link>
              </li>

              <li>
                <Link to="/university-course" className="hover:text-red-500">
                  • University Courses
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h2 className="mb-6 text-2xl font-bold sm:mb-8 sm:text-3xl">Information</h2>

            <ul className="space-y-4 text-base text-gray-200 sm:text-lg">
              <li>
                <Link to="/contact-us" className="hover:text-red-500">
                  • Contact Us
                </Link>
              </li>

              <li>
                <Link to="/privacy-policy" className="hover:text-red-500">
                  • Privacy Policy
                </Link>
              </li>

              <li>
                <Link to="/faq" className="hover:text-red-500">
                  • FAQ's
                </Link>
              </li>

              <li>
                <Link to="/terms" className="hover:text-red-500">
                  • Term & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-600 my-12"></div>

        {/* Bottom */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          <p className="text-center text-base font-semibold text-gray-200 sm:text-lg lg:text-left">
            © 2026 Neurosharp Software Pvt. Ltd..
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
            <a
              href="#"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#3b5998] duration-300 hover:scale-110 sm:h-14 sm:w-14"
            >
              <FaFacebookF size={22} />
            </a>

            <a
              href="#"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-linear-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5] duration-300 hover:scale-110 sm:h-14 sm:w-14"
            >
              <FaInstagram size={22} />
            </a>

            <a
              href="#"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1DA1F2] duration-300 hover:scale-110 sm:h-14 sm:w-14"
            >
              <FaTwitter size={22} />
            </a>

            <a
              href="#"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF0000] duration-300 hover:scale-110 sm:h-14 sm:w-14"
            >
              <FaYoutube size={22} />
            </a>

            <a
              href="#"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0A66C2] duration-300 hover:scale-110 sm:h-14 sm:w-14"
            >
              <FaLinkedinIn size={22} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
