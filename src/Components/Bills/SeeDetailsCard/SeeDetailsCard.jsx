import React, { useEffect, useState } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { Link, useParams } from "react-router";
import { toast, ToastContainer } from "react-toastify";

const SeeDetailsCard = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    fetch("/bills.json")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => toast.error(err.message));
  },[]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }

  const findData = data.find((item) => String(item.id) === id);

  if (!findData) {
    return (
      <div className="card min-h-screen flex items-center justify-center space-y-4">
        <p className="font-bold text-2xl text-center">Page Not Found 404</p>
        <Link className="btn btn-primary mx-auto flex w-fit" to={"/"}>
          <IoMdArrowRoundBack /> Go To Home{" "}
        </Link>
      </div>
    );
  }
  console.log(findData)
	const { icon,bill_type, organization,amount, due_date } = findData;
  return (
    <div className="bg-base-300">
		  <div className="flex flex-col md:flex-row lg:gap-5 border my-20 w-11/12 lg:w-9/12 mx-auto bg-base-100 rounded-3xl p-4 items-center">
			  <div className="lg:w-[30%] md:w-[50%]">
				  <img src={icon} className="rounded-2xl border-2 w-full h-[200px] lg:w-[500px] lg:h-[200px] md:w-[300px] md:h-[200px] " alt="Organization-Image"/>
			  </div>
			  <div className="lg:w-[70%] mx-auto md:w-[50%] my-5 md:my-0  flex flex-col items-center justify-center space-y-5">
				  <h1 className="lg:text-3xl text-xl">Organization: <span className="font-bold">{organization}</span></h1>
				  <p className="lg:text-xl">Bill Type: <span className="font-bold">{bill_type}</span></p>
				  <p className="lg:text-xl">Amount: <span className="font-bold">{amount} $</span></p>
				  <p>Due Date: <span className="text-red-500">{due_date}</span></p>
				  <button className="btn btn-success w-full">Pay Now</button>
			  </div>
		  </div>

      <ToastContainer />
    </div>
  );
};

export default SeeDetailsCard;
