import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaUserTie,
  FaFileSignature,
  FaRupeeSign,
} from "react-icons/fa";

import whyJoinImage from "../../assets/HeroSliderImg-1.png"; // Replace with your image

function HeroPageWhyJoinUs() {
  const features = [
    {
      icon: <FaUserGraduate />,
      title: "Scholarship Facility",
      description:
        "Deserving students at Neuro Sharp – Best Computer Institute in Jaipur get the opportunity to avail scholarships and special discounts, making courses like Tally & GST, Digital Marketing, and Spoken English affordable without financial burden.",
    },
    {
      icon: <FaChalkboardTeacher />,
      title: "Skilled Lecturers",
      description:
        "Our highly qualified and experienced trainers provide practical learning with real-life case studies and doubt-solving sessions, ensuring strong skills in IT, Accounts, and Professional Courses in Jaipur.",
    },
    {
      icon: <FaBook />,
      title: "Book Library & Store",
      description:
        "Access a wide range of study materials, e-books, and practice sets specially designed for Tally, GST, Web Designing, and Computer Courses in Jaipur, to enhance your learning anytime, anywhere.",
    },
    {
      icon: <FaUserTie />,
      title: "Placement Support",
      description:
        "Get complete placement assistance in Jaipur with career guidance, interview preparation, and job opportunities at top companies after completing Tally, GST, or IT Courses.",
    },
    {
      icon: <FaFileSignature />,
      title: "Get Online Certificate",
      description:
        "Earn industry-recognized online certificates in Tally, Digital Marketing, Web Designing, and Computer Courses that boost your resume and career prospects in IT and professional fields.",
    },
    {
      icon: <FaRupeeSign />,
      title: "Affordable Fees",
      description:
        "Neuro Sharp offers quality education at pocket-friendly fees in Jaipur with flexible payment options for students and working professionals, making it the best choice for Computer and Tally Courses.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div>
            <p className="text-red-600 uppercase font-bold tracking-wider">
              Why Us?
            </p>

            <h2 className="text-5xl font-bold mt-4 mb-10">
              Why Join Neurosharp
            </h2>

            <img
              src={whyJoinImage}
              alt="Why Join Neurosharp"
              className="w-full max-w-lg mx-auto lg:mx-0"
            />
          </div>

          {/* Right Side */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {features.map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-md p-8 text-center bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Icon */}
                <div className="w-24 h-24 rounded-full border border-red-100 flex items-center justify-center mx-auto mb-6">
                  <div className="text-red-600 text-4xl">{item.icon}</div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>

                {/* Description */}
                <p className="text-gray-600 leading-8 text-[15px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroPageWhyJoinUs;
