import { FaCheckCircle } from "react-icons/fa";

function CourseDetailsOB() {
  return (
    <section className="bg-[#fff7f7] py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <div>
            <h2 className="text-5xl font-bold text-gray-900 mb-10">
              10th / 12th
            </h2>

            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <FaCheckCircle className="text-black text-2xl mt-1" />
                <p className="text-2xl leading-10 text-gray-800">
                  Complete your <strong>10th or 12th</strong> class through{" "}
                  <strong>NIOS & BOSSE</strong> open board.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <FaCheckCircle className="text-black text-2xl mt-1" />
                <p className="text-2xl leading-10 text-gray-800">
                  Study with flexible learning options and{" "}
                  <strong>offline and online exam</strong> facilities.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <FaCheckCircle className="text-black text-2xl mt-1" />
                <p className="text-2xl leading-10 text-gray-800">
                  Earn a valid{" "}
                  <strong>
                    certificate accepted for all government and private jobs.
                  </strong>
                </p>
              </div>
            </div>

            <button className="mt-14 bg-red-600 hover:bg-red-700 text-white text-2xl font-semibold px-10 py-5 rounded-lg transition duration-300 shadow-lg hover:shadow-xl hover:scale-105">
              Schedule A Demo
            </button>
          </div>

          {/* Right Side */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200"
              alt="10th 12th Course"
              className="w-full h-[620px] object-cover rounded-xl shadow-2xl hover:scale-[1.02] transition duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourseDetailsOB;
