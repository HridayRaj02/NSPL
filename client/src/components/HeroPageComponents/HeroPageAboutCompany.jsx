import { Link } from "react-router-dom";
import aboutImage from "../../assets/HeroSliderImg-1.png"; // Replace with your actual image

function HeroPageAboutCompany() {
    return (
      <>
        <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
          {/* Left Dotted Background */}
          <div
            className="absolute left-0 top-0 w-60 h-full opacity-20"
            style={{
              backgroundImage: "radial-gradient(#cbd5e1 2px, transparent 2px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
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
                <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-6xl">
                  Neurosharp Software Pvt. Ltd.
                </h2>

                <p className="mt-4 text-lg text-gray-600 sm:mt-6 sm:text-xl lg:text-2xl">
                  (Software Training & Development Company)
                </p>

                <p className="mt-6 text-base leading-7 text-gray-600 sm:mt-8 sm:text-lg sm:leading-9">
                  NSPL (Neurosharp Software Pvt. Ltd.) Training Institute is a
                  unit of Neuro Sharp Education Trust. It was started in 2005
                  with a vision to provide Technical computer education to
                  students from all walks of life.
                </p>

                <p className="mt-5 text-base leading-7 text-gray-600 sm:mt-6 sm:text-lg sm:leading-9">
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
                  className="mt-8 inline-block rounded bg-[#d52b1e] px-7 py-3 text-base font-semibold text-white transition hover:bg-red-700 sm:mt-10 sm:px-10 sm:py-4 sm:text-lg"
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
