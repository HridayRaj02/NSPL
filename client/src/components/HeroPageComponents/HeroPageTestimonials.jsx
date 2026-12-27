import { FaStar, FaQuoteRight } from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import student1 from "../../assets/HeroSliderImg-1.png";
import student2 from "../../assets/HeroSliderImg-1.png";
import student3 from "../../assets/HeroSliderImg-1.png";

function HeroPageTestimonials() {
  const testimonials = [
    {
      image: student1,
      name: "Shahrukh Khan",
      review:
        "My name is Shahrukh, and I had a very positive experience at NSPL Institute, Lalkothi Branch, Jaipur. I joined the Computer Basics Course and it was truly the best decision for starting my computer learning journey.",
    },
    {
      image: student2,
      name: "Shyam Sundar Das",
      review:
        "I completed the Basic to Advanced Excel Course and it really boosted my Excel skills. The teaching style covered everything from basic formulas to advanced concepts.",
    },
    {
      image: student3,
      name: "Rahul Sharma",
      review:
        "Excellent faculty and practical learning environment. I highly recommend Neurosharp to anyone looking to build a career in IT.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-red-600 uppercase font-bold tracking-wider">
            Testimonials
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            What Our Students Have To Say
          </h2>
        </div>

        {/* Testimonials Slider */}
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={3}
          centeredSlides={true}
          loop={true}
          spaceBetween={35}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              {({ isActive }) => (
                <div
                  className={`relative rounded-lg border border-red-100 bg-white transition-all duration-500 p-8 md:p-10 min-h-[380px] ${
                    isActive ? "scale-100 shadow-xl" : "scale-90 opacity-60"
                  }`}
                >
                  {/* Quote Icon */}
                  <FaQuoteRight
                    className="absolute top-8 right-8 text-gray-100"
                    size={42}
                  />

                  {/* Student Details */}
                  <div className="flex items-center gap-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover"
                    />

                    <h3 className="text-xl md:text-2xl font-semibold">
                      {item.name}
                    </h3>
                  </div>

                  {/* Star Ratings */}
                  <div className="flex gap-1 mt-8 text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar key={star} />
                    ))}
                  </div>

                  {/* Review */}
                  <p className="mt-8 text-gray-600 leading-8 text-base md:text-lg">
                    {item.review}
                  </p>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default HeroPageTestimonials;
