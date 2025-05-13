import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { ToastContainer, toast } from "react-toastify";
import { Link } from "react-router";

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
      {data.length > 0 && (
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
                <div className="absolute inset-0 bg-black/60"></div>

                {/* Centered Title */}
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-1 md:space-y-5 lg:space-y-8">
                  <h2 className="text-2xl md:text-5xl w-[300px] md:w-[600px] lg:w-[800px]  lg:text-6xl font-bold text-white text-center px-4">
                    {slide.title}
                  </h2>
                  <p className=" text-[.5rem]  md:text-sm  lg:text-xl text-gray-300 w-[300px] md:w-[600px] lg:w-[800px] text-center ">
                    Pay your electricity, gas, water, and internet bills
                    instantly with SwiftPay. Experience fast, secure, and
                    hassle-free transactions anytime. Save your valuable time
                    and manage all your payments in one place. SwiftPay makes
                    your life easier, smarter, and stress-free — all with just a
                    single click.
                  </p>
                  <Link
                    className="btn btn-secondary btn-sm md:btn-md lg:btn-lg"
                    to={"/bills"}
                  >
                    Bill Pay now
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
      <ToastContainer />
    </div>
  );
};

export default MySlider;
