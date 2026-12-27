function CourseDetailsOC() {
  return (
    <section className="bg-gradient-to-r from-red-50 via-white to-red-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-8">
              Online Courses
            </h1>

            <p className="text-2xl leading-10 text-gray-800 mb-12">
              Online Education is the modern way to learn, offering students the
              freedom to study from anywhere with the support of interactive
              digital tools. At NSPL – The Group of Education, we connect
              learners with top universities offering accredited online
              undergraduate and postgraduate programs. Our goal is to make
              quality education accessible, flexible, and career-oriented for
              everyone in the digital age.
            </p>

            <button className="bg-red-600 hover:bg-red-700 text-white font-semibold text-xl px-8 py-5 rounded-md transition duration-300">
              Schedule A Demo
            </button>
          </div>

          {/* Right Image */}
          <div>
            <img
              src="/Images/online-course.jpg"
              alt="Online Courses"
              className="w-full h-[600px] object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourseDetailsOC;
