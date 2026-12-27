function CourseDetailsDC() {
  return (
    <section className="py-20 bg-gradient-to-r from-red-50 via-white to-red-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}

          <div>
            <h1 className="text-5xl font-bold uppercase text-gray-900 mb-8">
              Distance Education
            </h1>

            <p className="text-xl leading-10 text-gray-700">
              Distance Education offers flexible learning for students and
              professionals who wish to study without attending regular classes.
            </p>

            <p className="text-xl leading-10 text-gray-700 mt-6">
              At NSPL – The Group of Education, we provide
              <span className="font-semibold">
                {" "}
                UGC-recognized and NAAC-accredited{" "}
              </span>
              UG and PG programs through top universities, helping learners gain
              quality education and career growth from anywhere.
            </p>

            <button className="mt-12 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              Schedule A Demo
            </button>
          </div>

          {/* Right Image */}

          <div>
            <img
              src="/images/distance-education.jpg"
              alt="Distance Education"
              className="rounded-2xl shadow-2xl w-full object-cover hover:scale-105 transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourseDetailsDC;
