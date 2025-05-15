import React, { useEffect, useState } from "react";

const OurServices = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("/billCard.json")
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setBills(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <span className="loading loading-spinner text-accent flex mx-auto size-10  items-center "></span>
    );
  }

  return (
    <div>
      <div className="w-11/12 mx-auto my-3 md:my-6 lg:my-14">
        <h1 className="font-bold text-3xl  text-center my-5 lg:my-8 ">
          Our Services
        </h1>
        <p className="text-center text-xs md:text-[.9rem] md:w-[650px] lg:w-[800px] mx-auto mb-5 lg:mb-8 text-gray-400">
          Our platform offers fast and secure utility bill payments, including
          electricity, water, gas, and internet. With real-time updates, digital
          receipts, and user-friendly navigation, managing your monthly expenses
          is easier than ever. Pay anytime, anywhere—no queues, no delays.
          Trusted by thousands for convenience, reliability, and 24/7 service
          access.
        </p>
        <div className="grid md:grid-cols-3 lg:grid-cols-5  gap-5">
          {bills.map((bill) => (
			  <div key={bill.id} className="border-2 space-y-1 rounded-2xl lg:p-5 p-3 bg-base-100 text-center shadow-2xl hover:scale-110 duration-300 transition transform">
				  <img className="w-5/12 rounded-2xl mx-auto"  src={bill.image} alt="Bill-Image" />
              <h1 className="font-semibold mt-3 text-xl">{bill.title}</h1>
				  <p className="text-gray-500 text-xs">{bill.description}</p>
				  <p className="font-semibold">{bill.tag}</p>
				  <p className="text-green-500">{bill.processing_time}</p>
				  <div className="flex gap-1 justify-center">
				  {
					  bill['payment_methods'].map((bil,index) => <p key={index} className="text-xs lg:text-xs md:text-[0.7rem] bg-green-600 rounded-2xl px-1 text-white">{bil}</p>)
				  }
				  </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurServices;
