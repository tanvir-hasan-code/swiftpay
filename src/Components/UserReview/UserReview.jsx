import React, { useEffect, useState } from "react";
import UserReviewCard from "./UserReviewCard";
import {Swiper, SwiperSlide} from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

const UserReview = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/userReview.json")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <span className="loading loading-spinner text-accent w-10 h-10"></span>
      </div>
    );
  }

  return (
    <div className="w-11/12 mx-auto my-3 md:my-6 lg:my-14">
      <h1 className="font-bold text-3xl  text-center md:text-start my-5 lg:my-2 ">
        What Our Users Say
      </h1>
      <p className="text-gray-500 text-center md:text-start">
        Real feedback from happy users who trust us for easy bill payments.
      </p>
      <div>
        {data.length > 0 && (
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation ={false}
            autoplay={{ delay: 1000, disableOnInteraction: false }}
            loop={true}
            spaceBetween={20}
            breakpoints={{
              0: {
                slidesPerView: 2,
              },
              640: {
                slidesPerView: 4,
              },
              1024: {
                slidesPerView: 6,
              },
            }}
				  >
					  {
						  data.map(data => (
							  <SwiperSlide key={data.id}>
								  <UserReviewCard data={data}></UserReviewCard>
					  </SwiperSlide>
				  ))
			  }
		  </Swiper>
        )}
      </div>
    </div>
  );
};

export default UserReview;
