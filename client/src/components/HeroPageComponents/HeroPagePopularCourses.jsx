import olevel from "../../assets/HeroSliderImg-1.png";
import tally from "../../assets/HeroSliderImg-1.png";
import excel from "../../assets/HeroSliderImg-1.png";
import basics from "../../assets/HeroSliderImg-1.png";
import advancedPython from "../../assets/HeroSliderImg-1.png";
import corePython from "../../assets/HeroSliderImg-1.png";
import php from "../../assets/HeroSliderImg-1.png";
import java from "../../assets/HeroSliderImg-1.png";

function HeroPagePopularCourses() {
  const courses = [
    {
      image: olevel,
      title: "O Level",
      description:
        "O Level Computer Course in Jaipur Looking for the best O Level course in Jaipur? Neuro Sharp offers quality training.",
    },
    {
      image: tally,
      title: "Tally Prime",
      description:
        "Tally Prime Training in Jaipur with GST, Accounting & Payroll. Learn from industry experts.",
    },
    {
      image: excel,
      title: "Advance Excel",
      description:
        "Master Advanced Excel for MIS, Data Analysis, Reporting, Dashboards and Automation.",
    },
    {
      image: basics,
      title: "Computer Basics",
      description:
        "Learn Computer Basics and improve your digital skills for academics and professional growth.",
    },
    {
      image: advancedPython,
      title: "Advanced Python",
      description:
        "Advanced Python Training covering OOP, APIs, Automation, Django and Real-world Projects.",
    },
    {
      image: corePython,
      title: "Core Python",
      description:
        "Beginner-friendly Python course covering programming fundamentals and problem solving.",
    },
    {
      image: php,
      title: "PHP",
      description:
        "PHP Development with MySQL, Laravel and complete Web Development training.",
    },
    {
      image: java,
      title: "Advanced Java",
      description:
        "Advanced Java Training including JDBC, Servlets, JSP, Spring Boot and Projects.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-red-600 uppercase font-bold tracking-widest">
            Popular Courses
          </p>

          <h2 className="mt-3 text-5xl font-bold text-gray-900">
            Pick A Course To Get Started
          </h2>
        </div>

        {/* Courses */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="group bg-white rounded-md overflow-hidden transition duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="overflow-hidden rounded-md">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-60 object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="pt-5">
                <h3 className="text-2xl font-semibold text-center">
                  {course.title}
                </h3>

                <p className="mt-4 text-gray-600 text-[15px] leading-7 line-clamp-3">
                  {course.description}
                </p>

                <button className="mt-6 bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-md transition">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroPagePopularCourses;
