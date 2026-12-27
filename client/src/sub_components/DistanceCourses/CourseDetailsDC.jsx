function CourseDetailsDC() {
  return (
    <section className="bg-gradient-to-r from-red-50 via-white to-red-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}

          <div>
            <h1 className="mb-5 text-3xl font-bold uppercase text-gray-900 sm:mb-8 sm:text-4xl lg:text-5xl">
              Distance Education
            </h1>

            <p className="text-base leading-7 text-gray-700 sm:text-xl sm:leading-10">
              Distance Education offers flexible learning for students and
              professionals who wish to study without attending regular classes.
            </p>

            <p className="mt-5 text-base leading-7 text-gray-700 sm:mt-6 sm:text-xl sm:leading-10">
              At NSPL – The Group of Education, we provide
              <span className="font-semibold">
                {" "}
                UGC-recognized and NAAC-accredited{" "}
              </span>
              UG and PG programs through top universities, helping learners gain
              quality education and career growth from anywhere.
            </p>

            <button className="mt-8 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-red-700 hover:shadow-xl sm:mt-12 sm:px-8 sm:py-4">
              Schedule A Demo
            </button>
          </div>

          {/* Right Image */}

          <div>
            <img
              src="/images/distance-education.jpg"
              alt="Distance Education"
              className="w-full rounded-2xl object-cover shadow-2xl transition-all duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourseDetailsDC;
