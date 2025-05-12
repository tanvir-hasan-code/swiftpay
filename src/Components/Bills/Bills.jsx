import React, { Suspense, useEffect, useState } from "react";
import BillCard from "./BillCard";


const Bills = () => {
	const [bills, setBills] =useState([])
	const [loading, setLoading] = useState(true)


	useEffect(() => {
		fetch('/bills.json').then(res => res.json()).then(data => {
			setBills(data)
			setLoading(false)
		})
	},[])

	if (loading) {
		return (
		  <div className="flex justify-center items-center min-h-screen">
			<span className="loading loading-spinner loading-xl"></span>
		  </div>
		);
	  }


  return (
    <div>
      <h1 className="font-bold text-2xl md:text-3xl lg:text-4xl md:my-5 text-center">
        Bills
      </h1>
			  <div className="grid gap-5 my-8">
				  {
					  bills.map(bill =><BillCard bill={bill} key={bill.id}></BillCard>)
				  }
		</div>
    </div>
  );
};

export default Bills;
