import React, { useEffect, useState } from "react";
import BillCard from "./BillCard";

const Bills = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterBills, setFilterBills] = useState([]);
  const [selectFilterBills, setSelectFilterBills] = useState("all");

  useEffect(() => {
    fetch("/bills.json")
      .then((res) => res.json())
      .then((data) => {
		  setBills(data);
		  setFilterBills(data)
        setLoading(false);
      });
  }, []);

  const handleSelectChange = (e) => {
    const selected = e.target.value;
    setSelectFilterBills(selected);
    if (selected === "all") {
      setFilterBills(bills);
    } else {
      const filtered = bills.filter((bill) => bill.bill_type === selected);
      setFilterBills(filtered);
    }
  };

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
      <div className="flex justify-end items-center gap-3 w-11/12 mx-auto mb-6 my-4 md:my-5">
	  <span className="font-bold">Short By:</span>
        <select
          value={selectFilterBills}
          onChange={handleSelectChange}
          className="border border-gray-300 p-2 rounded"
        >
          <option value="all">All</option>
          <option value="electricity">Electricity</option>
          <option value="gas">Gas</option>
          <option value="water">Water</option>
          <option value="internet">Internet</option>
          <option value="mobile">Mobile</option>
        </select>
      </div>
      <div className="grid gap-5 my-8">
        {filterBills.map((bill) => (
          <BillCard bill={bill} key={bill.id}></BillCard>
        ))}
      </div>
    </div>
  );
};

export default Bills;
