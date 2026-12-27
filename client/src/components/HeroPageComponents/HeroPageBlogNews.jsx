import graphicDesign from "../../assets/HeroSliderImg-1.png";
import nsplEducation from "../../assets/HeroSliderImg-1.png";
import digitalMarketing from "../../assets/HeroSliderImg-1.png";

function HeroPageBlogNews() {
  const blogs = [
    {
      image: graphicDesign,
      category: "IT Courses",
      title: "Graphic Designing",
      date: "August 21, 2025",
      author: "Admin",
      description:
        "Graphic Designing is the art of communicating ideas visually using images, typography, and colors. In the modern digital era it has become one of the most demanded creative skills.",
    },
    {
      image: nsplEducation,
      category: "Default",
      title: "NSPL EDUCATION",
      date: "December 17, 2025",
      author: "Admin",
      description:
        "NSPL Education provides quality technical education and professional training programs to help students build successful careers in the IT industry.",
    },
    {
      image: digitalMarketing,
      category: "IT Courses",
      title: "Digital Marketing",
      date: "August 21, 2025",
      author: "Admin",
      description:
        "In today's competitive world every business needs an online presence. Learn SEO, Social Media Marketing, Google Ads, Content Marketing and much more.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-red-600 font-bold uppercase tracking-wider text-lg">
            Blog & News
          </p>

          <h2 className="text-5xl font-bold mt-3">Get News with Neurosharp</h2>
        </div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="border border-red-100 rounded-lg overflow-hidden bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-60 object-cover transition duration-500 hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-7">
                {/* Category */}
                <span className="inline-block bg-red-600 text-white text-sm font-semibold px-5 py-2 rounded-md uppercase">
                  {blog.category}
                </span>

                {/* Title */}
                <h3 className="text-3xl font-semibold mt-6">{blog.title}</h3>

                {/* Date */}
                <p className="mt-5 text-gray-500 italic text-lg">
                  {blog.date} By {blog.author}
                </p>

                {/* Description */}
                <p className="mt-6 text-gray-600 leading-8 line-clamp-3">
                  {blog.description}
                </p>

                {/* Read More */}
                <button className="mt-8 text-2xl text-gray-700 border-b-2 border-gray-700 hover:text-red-600 hover:border-red-600 transition">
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

export default HeroPageBlogNews;
