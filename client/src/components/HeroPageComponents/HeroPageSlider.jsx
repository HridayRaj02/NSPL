import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import slide1 from "../../assets/HeroSliderImg-1.png";
import slide2 from "../../assets/HeroSliderImg-1.png";
import slide3 from "../../assets/HeroSliderImg-1.png";
import slide4 from "../../assets/HeroSliderImg-1.png";

function HeroPageSlider() {
  const slides = [slide1, slide2, slide3, slide4];

  return (
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      slidesPerView={1}
      loop
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      pagination={{ clickable: true }}
      navigation
      className="h-64 w-full sm:h-96 lg:h-[650px]"
    >
      {slides.map((image, index) => (
        <SwiperSlide key={index}>
          <img
            src={image}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default HeroPageSlider;
