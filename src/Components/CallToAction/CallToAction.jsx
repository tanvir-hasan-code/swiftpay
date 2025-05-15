import React from "react";
import {
  FaUserCheck,
  FaFileInvoiceDollar,
  FaCreditCard,
  FaReceipt,
} from "react-icons/fa";

const HowItWorks = () => {
  return (
    <section className="py-12 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          কিভাবে কাজ করে?
        </h2>
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <div className="mb-4 flex justify-center">{step.icon}</div>
              <h3 className="text-xl font-semibold text-center mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 text-center">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
