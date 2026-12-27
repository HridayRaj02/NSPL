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
      <div className="max-w-7xl mx-auto h-8 flex items-center justify-between">
        {/* Left Side */}
        <div className="flex items-center gap-6 text-sm font-semibold">
          <a
            href="tel:+919783460800"
            className="flex items-center gap-2 hover:text-gray-200 transition"
          >
            <FaPhoneAlt className="text-xl" />
            <span>+91 97834 60800</span>
          </a>

          <a
            href="mailto:neurosharp@gmail.com"
            className="flex items-center gap-2 hover:text-gray-200 transition"
          >
            <FaEnvelope className="text-xl" />
            <span>neurosharp@gmail.com</span>
          </a>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6 text-md">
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
