import React from "react";
import { IoMdStar } from "react-icons/io";

const UserReviewCard = ({data}) => {
	const {name, photo, rating, review} = data;
  return (
	  <div className="bg-base-100 rounded-2xl my-4 lg:my-8 shadow-xl p-4 h-32 lg:h-56 transition hover:scale-110 duration-300  ">
		  <img className="rounded-full w-10 lg:w-20 mx-auto" src={photo} alt="User-Review Photo" />
		  <div className=" lg:space-y-2">
		  <h1 className="font-bold text-[.6rem] md:text-sm lg:text-[1rem] text-center">{name}</h1>
		  <p className="text-center text-sm text-[.4rem] md:text-[.5rem] lg:text-[.7rem] text-green-400">{review}</p>
		  <p className="flex items-center justify-center text-[.4rem] md:text-[.5rem] lg:text-[.7rem] gap-2"> <span className="flex text-yellow-400"><IoMdStar/><IoMdStar/><IoMdStar/><IoMdStar/><IoMdStar/> </span>{rating}</p>
		  </div>
    </div>
  );
};

export default UserReviewCard;
