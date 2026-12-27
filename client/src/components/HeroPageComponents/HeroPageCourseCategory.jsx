import { FaUniversity, FaDesktop, FaBriefcase, FaScroll } from "react-icons/fa";

const courses = [
  {
    title: "University Courses",
    icon: <FaUniversity size={80} />,
  },
  {
    title: "Training Course",
    icon: <FaDesktop size={80} />,
  },
  {
    title: "Job Oriented Course",
    icon: <FaBriefcase size={80} />,
  },
  {
    title: "Diploma Courses",
    icon: <FaScroll size={80} />,
  },
];

function HeroPageCourseCategories() {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
      {/* Left Dots Background */}
      <div
        className="absolute left-0 top-0 h-full w-52 opacity-20"
        style={{
          backgroundImage: "radial-gradient(#d1d5db 2px, transparent 2px)",
          backgroundSize: "28px 28px",
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-red-600 uppercase font-bold tracking-wider text-lg">
            Learn, Grow, and Achieve Your Dreams with Our Diverse Range of
            Courses.
          </p>

          <h2 className="text-5xl font-bold text-gray-900 mt-4">
            Explore Our Course Categories
          </h2>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {courses.map((course, index) => (
            <div
              key={index}
              className="flex flex-col items-center group cursor-pointer"
            >
              {/* Icon Circle */}
              <div className="w-40 h-40 rounded-full border border-red-100 bg-white shadow-sm flex items-center justify-center transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-2">
                <div className="text-black group-hover:text-red-600 transition">
                  {course.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="mt-8 text-3xl font-semibold text-gray-900 text-center">
                {course.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroPageCourseCategories;
