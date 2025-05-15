import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { ToastContainer, toast } from "react-toastify";

const OrganizationSlider = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  

  useEffect(() => {
    fetch("/bills.json")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((error) => toast.error(error.message));
  }, []);

  if(loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <span className="loading loading-spinner text-accent w-10 h-10"></span>
      </div>
    );
  }

  return (
    <div className="w-11/12 mx-auto my-3 md:my-6 lg:my-14">
      <h1 className="font-bold text-3xl  text-center my-5 lg:my-8 ">
        Our Organizations
      </h1>
      <p className="text-center text-xs md:text-[.9rem] md:w-[650px] lg:w-[800px] mx-auto mb-5 lg:mb-8 text-gray-400">
        Leading organizations around the world trust us for innovation and
        growth. We take pride in collaborating with top companies who believe in
        our technology, values, and quality services. Together, we are building
        a smarter, more promising future.
      </p>
      {data.length > 0 && (
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={false}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          loop={true}
          spaceBetween={20}
          breakpoints={{
            0: {
              slidesPerView: 2,
            },
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
        >
          {data.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative w-full aspect-[16/7] overflow-hidden rounded-lg">
                <img
                  src={slide.icon}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
      <ToastContainer />
    </div>
  );
};

export default OrganizationSlider;
