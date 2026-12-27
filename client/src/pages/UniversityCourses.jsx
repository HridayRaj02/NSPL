import { Link } from "react-router-dom";

function UniversityCourses() {
  const courses = [
    {
      title: "Open Board",
      path: "/universitycourses/open-board",
      image:
        "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800",
    },
    {
      title: "Distance Course",
      path: "/universitycourses/distance-courses",
      image:
        "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=800",
    },
    {
      title: "Online Courses",
      path: "/universitycourses/online-courses",
      image:
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800",
    },
    {
      title: "Regular Courses",
      path: "/universitycourses/regular-courses",
      image:
        "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-gray-900">
            University Courses
          </h2>

          <div className="w-24 h-[3px] bg-gray-300 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {courses.slice(0, 3).map((course, index) => (
            <Link to={course.path} key={index} className="group cursor-pointer">
              <div className="overflow-hidden rounded-xl shadow-lg">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-80 object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <h3 className="text-center text-3xl font-semibold mt-6 group-hover:text-red-600 transition">
                {course.title}
              </h3>
            </Link>
          ))}
        </div>

        {/* Bottom Center Card */}
        <div className="flex justify-center mt-12">
          <Link to={courses[3].path} className="group cursor-pointer w-full md:w-[60%] lg:w-[40%]">
            <div className="overflow-hidden rounded-xl shadow-lg">
              <img
                src={courses[3].image}
                alt={courses[3].title}
                className="w-full h-80 object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <h3 className="text-center text-3xl font-semibold mt-6 group-hover:text-red-600 transition">
              {courses[3].title}
            </h3>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default UniversityCourses;
