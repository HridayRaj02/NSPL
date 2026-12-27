function CourseDetailsRC() {
  return (
    <section className="bg-gradient-to-r from-red-50 via-white to-red-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-8">
              Regular Courses
            </h1>

            <p className="text-2xl leading-10 text-gray-800 mb-12">
              Regular Education provides students with structured,
              classroom-based learning and direct interaction with faculty and
              peers. At NSPL – The Group of Education, our regular programs
              focus on academic excellence, practical learning, and overall
              personality development. With expert guidance, modern facilities,
              and an industry-oriented curriculum, we prepare students for
              real-world success through continuous learning and active
              participation.
            </p>

            <button className="bg-red-600 hover:bg-red-700 text-white font-semibold text-xl px-8 py-5 rounded-md transition-all duration-300 shadow-md hover:shadow-lg">
              Schedule A Demo
            </button>
          </div>

          {/* Right Image */}
          <div>
            <img
              src="/Images/regular-course.jpg"
              alt="Regular Courses"
              className="w-full h-[600px] object-cover rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourseDetailsRC;
