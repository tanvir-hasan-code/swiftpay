import React, { useEffect, useState } from "react";
import {
  FaUserCheck,
  FaFileInvoiceDollar,
  FaCreditCard,
  FaReceipt,
} from "react-icons/fa";


const iconMap = {
  FaUserCheck: <FaUserCheck size={40} className="text-blue-600" />,
  FaFileInvoiceDollar: <FaFileInvoiceDollar size={40} className="text-green-600" />,
  FaCreditCard: <FaCreditCard size={40} className="text-yellow-600" />,
  FaReceipt: <FaReceipt size={40} className="text-purple-600" />,
};

const HowItWorks = () => {
  const [steps, setStep] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/steps.json")
      .then((res) => res.json())
      .then((data) => {
        setStep(data)
        setLoading(false)
      });
  }, []);

  if(loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <span className="loading loading-spinner text-accent w-10 h-10"></span>
      </div>
    );
  }

  return (
    <section className="py-12 ">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
        How It Works?
        </h2>
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <div className="mb-4 flex justify-center">{iconMap[step.icon] || null}</div>
              <h3 className="text-xl font-semibold text-center mb-2">{step.title}</h3>
              <p className="text-gray-600 text-center">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
