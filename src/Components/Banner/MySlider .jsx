import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { toast } from "react-hot-toast";
import { ToastContainer } from "react-toastify";

const MySlider = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/bannerData.json")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((error) => toast.error(error.message));
  }, []);

  return (
    <div className="w-11/12 mx-auto my-3 md:my-6 lg:my-14">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={20}
        slidesPerView={1}
      >
        {data.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full aspect-[16/7] overflow-hidden rounded-lg">
              {/* Image */}
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

              {/* Centered Title */}
              <div className="absolute inset-0 flex items-center justify-center">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4">
                  {slide.title}
                </h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
		  </Swiper>
		  <ToastContainer/>
    </div>
  );
};

export default MySlider;
