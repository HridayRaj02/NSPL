import { FaCheckCircle } from "react-icons/fa";

function CourseDetailsOB() {
  return (
    <section className="bg-[#fff7f7] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Side */}
          <div>
            <h2 className="mb-6 text-3xl font-bold text-gray-900 sm:mb-10 sm:text-4xl lg:text-5xl">
              10th / 12th
            </h2>

            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <FaCheckCircle className="text-black text-2xl mt-1" />
                <p className="text-base leading-7 text-gray-800 sm:text-xl sm:leading-9 lg:text-2xl lg:leading-10">
                  Complete your <strong>10th or 12th</strong> class through{" "}
                  <strong>NIOS & BOSSE</strong> open board.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <FaCheckCircle className="text-black text-2xl mt-1" />
                <p className="text-base leading-7 text-gray-800 sm:text-xl sm:leading-9 lg:text-2xl lg:leading-10">
                  Study with flexible learning options and{" "}
                  <strong>offline and online exam</strong> facilities.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <FaCheckCircle className="text-black text-2xl mt-1" />
                <p className="text-base leading-7 text-gray-800 sm:text-xl sm:leading-9 lg:text-2xl lg:leading-10">
                  Earn a valid{" "}
                  <strong>
                    certificate accepted for all government and private jobs.
                  </strong>
                </p>
              </div>
            </div>

            <button className="mt-9 rounded-lg bg-red-600 px-6 py-3 text-base font-semibold text-white shadow-lg transition duration-300 hover:scale-105 hover:bg-red-700 hover:shadow-xl sm:mt-14 sm:px-10 sm:py-5 sm:text-xl lg:text-2xl">
              Schedule A Demo
            </button>
          </div>

          {/* Right Side */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200"
              alt="10th 12th Course"
              className="h-72 w-full rounded-xl object-cover shadow-2xl transition duration-500 hover:scale-[1.02] sm:h-96 lg:h-[620px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourseDetailsOB;
