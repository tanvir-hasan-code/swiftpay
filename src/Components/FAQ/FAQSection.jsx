import React from "react";

const FAQSection = () => {
  return (
	  <div className="w-11/12 mx-auto my-8">
		  <h1 className="font-bold text-3xl  text-center md:text-start my-5 lg:my-2 ">Frequently Asked Questions</h1>
		  <p className="text-gray-500 text-center md:text-start">Have questions about SwiftPay? Here are some of the most commonly asked questions to help you understand how our platform works. Still need help? Our support team is available 24/7!</p>
      <div className="join w-full join-vertical bg-base-100 rounded-2xl my-8">
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" defaultChecked />
          <div className="collapse-title font-semibold">
		  Q: What is SwiftPay?
          </div>
          <div className="collapse-content text-sm">
		  A: SwiftPay is a digital platform that allows users to pay utility bills such as electricity, gas, water, and internet securely and instantly from anywhere.
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title font-semibold">
		  Q: Is SwiftPay available 24/7?
          </div>
          <div className="collapse-content text-sm">
		  A: Yes, SwiftPay is accessible 24/7, allowing you to pay your bills anytime, even on holidays.
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title font-semibold">
		  Q: How can I pay a bill using SwiftPay?
          </div>
          <div className="collapse-content text-sm">
		  A: Just log in to your account, go to the Bills section, choose a bill, and click "Pay". Your balance will be used to complete the payment securely.
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title font-semibold">
		  Q: Is my payment information secure on SwiftPay?
          </div>
          <div className="collapse-content text-sm">
		  A: Absolutely. We use end-to-end encryption and secure authentication (like Firebase) to protect your data and transactions.
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title font-semibold">
		  Q: Can I see my previous payments or track my history?
          </div>
          <div className="collapse-content text-sm">
		  A: Yes, you can view your payment history from your profile and keep track of all successful transactions.
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
