import React from "react";
import { IoMdArrowRoundBack, IoMdArrowRoundForward } from "react-icons/io";
import { Link, useNavigate } from "react-router";
import image from '../../assets/errorpage.jpg'

const Error = () => {
	const navigate = useNavigate();
  return (
    <div className="card min-h-screen flex items-center justify-center space-y-4 bg-slate-600 p-10  md:px-24 ">
      <img src={image} className="rounded-2xl" alt="Page Not Found"></img>
      <span className="flex  md:flex-row justify-between w-full">
        <Link className="btn btn-secondary mx-auto flex w-fit" onClick={()=>navigate(-1)}>
          <IoMdArrowRoundBack size={24}/> Go Back{" "}
        </Link>
        <Link className="btn btn-accent mx-auto flex w-fit" to={"/"}>
           Go To Home{" "}<IoMdArrowRoundForward  size={24}/>
        </Link>
      </span>
    </div>
  );
};

export default Error;
