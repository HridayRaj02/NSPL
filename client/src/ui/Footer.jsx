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
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">
          {/* Contact */}
          <div>
            <h2 className="text-4xl font-bold mb-8">Contact Us</h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-xl mt-1 shrink-0" />
                <p className="text-2xl leading-relaxed text-gray-200">
                  C-35, Hansa Tower,
                  <br />
                  Lal Kothi Shopping
                  <br />
                  Centre, Tonk Road, Jaipur - 302015
                </p>
              </div>

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-xl" />
                <p className="text-2xl text-gray-200">+91 97834 60800</p>
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-xl" />
                <p className="text-2xl text-gray-200">neurosharp@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-4xl font-bold mb-8">Quick Links</h2>

            <ul className="space-y-5 text-2xl text-gray-200">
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
            <h2 className="text-4xl font-bold mb-8">Courses</h2>

            <ul className="space-y-5 text-2xl text-gray-200">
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
            <h2 className="text-4xl font-bold mb-8">Information</h2>

            <ul className="space-y-5 text-2xl text-gray-200">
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
          <p className="text-2xl font-semibold text-gray-200">
            © 2026 Neurosharp Software Pvt. Ltd..
          </p>

          <div className="flex gap-5">
            <a
              href="#"
              className="w-14 h-14 rounded-full bg-[#3b5998] flex items-center justify-center hover:scale-110 duration-300"
            >
              <FaFacebookF size={22} />
            </a>

            <a
              href="#"
              className="w-14 h-14 rounded-full bg-linear-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5] flex items-center justify-center hover:scale-110 duration-300"
            >
              <FaInstagram size={22} />
            </a>

            <a
              href="#"
              className="w-14 h-14 rounded-full bg-[#1DA1F2] flex items-center justify-center hover:scale-110 duration-300"
            >
              <FaTwitter size={22} />
            </a>

            <a
              href="#"
              className="w-14 h-14 rounded-full bg-[#FF0000] flex items-center justify-center hover:scale-110 duration-300"
            >
              <FaYoutube size={22} />
            </a>

            <a
              href="#"
              className="w-14 h-14 rounded-full bg-[#0A66C2] flex items-center justify-center hover:scale-110 duration-300"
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
