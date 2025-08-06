import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.min.css";

const ImageSwiper = () => {
  return (
    <Swiper
      spaceBetween={10} // space between slides
      slidesPerView={4} // Number of slides shown at a time
      loop={true} // Makes the swiper loop infinitely
      autoplay={{ delay: 3000 }} // Optional autoplay
    >
      <SwiperSlide>
        <img src="https://via.placeholder.com/300" alt="Image 1" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="https://via.placeholder.com/300" alt="Image 2" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="https://via.placeholder.com/300" alt="Image 3" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="https://via.placeholder.com/300" alt="Image 4" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="https://via.placeholder.com/300" alt="Image 5" />
      </SwiperSlide>
    </Swiper>
  );
};

export default ImageSwiper;
