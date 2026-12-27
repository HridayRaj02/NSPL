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
    <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      {/* Left Dots Background */}
      <div
        className="absolute left-0 top-0 h-full w-52 opacity-20"
        style={{
          backgroundImage: "radial-gradient(#d1d5db 2px, transparent 2px)",
          backgroundSize: "28px 28px",
        }}
      ></div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        {/* Heading */}
        <div className="mb-10 text-center sm:mb-16">
          <p className="text-sm font-bold uppercase tracking-wider text-red-600 sm:text-lg">
            Learn, Grow, and Achieve Your Dreams with Our Diverse Range of
            Courses.
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:mt-4 sm:text-4xl lg:text-5xl">
            Explore Our Course Categories
          </h2>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4">
          {courses.map((course, index) => (
            <div
              key={index}
              className="flex flex-col items-center group cursor-pointer"
            >
              {/* Icon Circle */}
              <div className="flex h-28 w-28 items-center justify-center rounded-full border border-red-100 bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl sm:h-40 sm:w-40">
                <div className="text-black group-hover:text-red-600 transition">
                  {course.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="mt-5 text-xl font-semibold text-center text-gray-900 sm:mt-8 sm:text-2xl lg:text-3xl">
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
