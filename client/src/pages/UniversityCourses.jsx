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
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        {/* Heading */}
        <div className="mb-10 text-center sm:mb-14">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            University Courses
          </h2>

          <div className="w-24 h-[3px] bg-gray-300 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {courses.slice(0, 3).map((course, index) => (
            <Link to={course.path} key={index} className="group cursor-pointer">
              <div className="overflow-hidden rounded-xl shadow-lg">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-64 lg:h-80"
                />
              </div>

              <h3 className="mt-4 text-center text-xl font-semibold transition group-hover:text-red-600 sm:mt-6 sm:text-2xl lg:text-3xl">
                {course.title}
              </h3>
            </Link>
          ))}
        </div>

        {/* Bottom Center Card */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <Link to={courses[3].path} className="group w-full cursor-pointer sm:w-[60%] lg:w-[40%]">
            <div className="overflow-hidden rounded-xl shadow-lg">
              <img
                src={courses[3].image}
                alt={courses[3].title}
                className="h-56 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-64 lg:h-80"
              />
            </div>

            <h3 className="mt-4 text-center text-xl font-semibold transition group-hover:text-red-600 sm:mt-6 sm:text-2xl lg:text-3xl">
              {courses[3].title}
            </h3>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default UniversityCourses;
