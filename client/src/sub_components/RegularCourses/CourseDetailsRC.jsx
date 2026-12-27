function CourseDetailsRC() {
  return (
    <section className="bg-gradient-to-r from-red-50 via-white to-red-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div>
            <h1 className="mb-5 text-3xl font-bold text-gray-900 sm:mb-8 sm:text-4xl lg:text-5xl">
              Regular Courses
            </h1>

            <p className="mb-8 text-base leading-7 text-gray-800 sm:mb-12 sm:text-xl sm:leading-9 lg:text-2xl lg:leading-10">
              Regular Education provides students with structured,
              classroom-based learning and direct interaction with faculty and
              peers. At NSPL – The Group of Education, our regular programs
              focus on academic excellence, practical learning, and overall
              personality development. With expert guidance, modern facilities,
              and an industry-oriented curriculum, we prepare students for
              real-world success through continuous learning and active
              participation.
            </p>

            <button className="rounded-md bg-red-600 px-6 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:bg-red-700 hover:shadow-lg sm:px-8 sm:py-5 sm:text-xl">
              Schedule A Demo
            </button>
          </div>

          {/* Right Image */}
          <div>
            <img
              src="/Images/regular-course.jpg"
              alt="Regular Courses"
              className="h-64 w-full rounded-lg object-cover shadow-xl sm:h-96 lg:h-[600px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourseDetailsRC;
