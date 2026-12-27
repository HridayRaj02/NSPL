import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

function TopBar() {
  return (
    <div className="bg-[#cf2e24] text-white">
      <div className="max-w-7xl mx-auto flex min-h-9 items-center justify-between gap-3 px-5 py-2 sm:px-6">
        {/* Left Side */}
        <div className="flex items-center gap-3 text-xs font-semibold sm:gap-6 sm:text-sm">
          <a
            href="tel:+919783460800"
            className="flex items-center gap-2 hover:text-gray-200 transition"
          >
            <FaPhoneAlt className="text-xl" />
            <span>+91 97834 60800</span>
          </a>

          <a
            href="mailto:neurosharp@gmail.com"
            className="hidden items-center gap-2 transition hover:text-gray-200 sm:flex"
          >
            <FaEnvelope className="text-xl" />
            <span>neurosharp@gmail.com</span>
          </a>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3 text-sm sm:gap-6 sm:text-base">
          <a href="#" className="hover:scale-110 transition">
            <FaFacebookF />
          </a>

          <a href="#" className="hover:scale-110 transition">
            <FaInstagram />
          </a>

          <a href="#" className="hover:scale-110 transition">
            <FaTwitter />
          </a>

          <a href="#" className="hover:scale-110 transition">
            <FaYoutube />
          </a>

          <a href="#" className="hover:scale-110 transition">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
