import student from "../../assets/HeroSliderImg-1.png";
import completed from "../../assets/HeroSliderImg-1.png";
import satisfaction from "../../assets/HeroSliderImg-1.png";
import experience from "../../assets/HeroSliderImg-1.png";

const statistics = [
  {
    image: student,
    number: "29.3 K",
    title: "STUDENT ENROLLED",
    color: "text-red-600",
  },
  {
    image: completed,
    number: "32.4 K",
    title: "CLASS COMPLETED",
    color: "text-green-500",
  },
  {
    image: satisfaction,
    number: "100 %",
    title: "SATISFACTION RATE",
    color: "text-purple-500",
  },
  {
    image: experience,
    number: "20",
    title: "Year of Experience",
    color: "text-orange-500",
  },
];

function HeroPageStatsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statistics.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md border-b-[5px] border-green-500 p-10 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              {/* Image */}
              <div className="flex justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-24 h-24 object-contain transition-transform duration-300 hover:scale-110"
                />
              </div>

              {/* Number */}
              <h2 className={`mt-8 text-6xl font-bold ${item.color}`}>
                {item.number}
              </h2>

              {/* Title */}
              <p className="mt-6 text-2xl text-gray-600">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroPageStatsSection;
