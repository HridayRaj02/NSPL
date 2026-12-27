import { Link } from "react-router-dom";
import aboutImage from "../../assets/HeroSliderImg-1.png"; // Replace with your actual image

function HeroPageAboutCompany() {
    return (
      <>
        <section className="relative py-20 bg-white overflow-hidden">
          {/* Left Dotted Background */}
          <div
            className="absolute left-0 top-0 w-60 h-full opacity-20"
            style={{
              backgroundImage: "radial-gradient(#cbd5e1 2px, transparent 2px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Image */}
              <div className="flex justify-center">
                <img
                  src={aboutImage}
                  alt="Neurosharp"
                  className="w-full max-w-xl object-contain"
                />
              </div>

              {/* Right Content */}
              <div>
                <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Neurosharp Software Pvt. Ltd.
                </h2>

                <p className="mt-6 text-2xl text-gray-600">
                  (Software Training & Development Company)
                </p>

                <p className="mt-8 text-lg text-gray-600 leading-9">
                  NSPL (Neurosharp Software Pvt. Ltd.) Training Institute is a
                  unit of Neuro Sharp Education Trust. It was started in 2005
                  with a vision to provide Technical computer education to
                  students from all walks of life.
                </p>

                <p className="mt-6 text-lg text-gray-600 leading-9">
                  Situated in the heart of the Pink City of Jaipur, NSPL is
                  efficiently imparting IT education to the growing young
                  generations. Within a span of 17 years, it has enhanced its
                  operation to more than 50 centers in 15 cities with a global
                  presence. The sole aim of this institute is to empower
                  students with practical knowledge and quality education
                  especially when technological advances have revolutionized
                  life on all fronts.
                </p>

                <Link
                  to="/about"
                  className="inline-block mt-10 bg-[#d52b1e] hover:bg-red-700 text-white font-semibold text-lg px-10 py-4 rounded transition duration-300"
                >
                  Read More
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
}

export default HeroPageAboutCompany;
