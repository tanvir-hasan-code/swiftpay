import React, { useEffect, useState } from "react";
import CountUp from "react-countup";
import {
  FaUsers,
  FaMoneyCheckAlt,
  FaShieldAlt,
  FaChartLine,
} from "react-icons/fa";

const icons = {
	FaUsers: <FaUsers size={40} className="text-blue-600" />,
	FaMoneyCheckAlt: <FaMoneyCheckAlt size={40} className="text-green-600"  />,
	FaShieldAlt:<FaShieldAlt size={40} className="text-purple-600"/>,
	FaChartLine:<FaChartLine size={40} className="text-orange-600"/>
}

const StatsSection = () => {
	const [stats, setStats] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetch('/performanceHighlight.json')
			.then(res => res.json())
			.then(data => {
				setStats(data)
				setLoading(false);
		}).catch(error =>console.log(error))
	}, [])
	
	if(loading) {
		return (
		  <div className="flex justify-center items-center min-h-[200px]">
			<span className="loading loading-spinner text-accent w-10 h-10"></span>
		  </div>
		);
	  }

  return (
    <section className="py-16 ">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">
          📊 Performance Highlights
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl  hover:scale-95 shadow-lg p-6 text-center transition"
            >
				  <div className="mb-4 flex justify-center">{icons[stat.icon] || 'No-Icon'}</div>
				  <h3 className="text-3xl font-bold text-gray-800"><CountUp end={stat.count} duration={10} decimals={!Number.isInteger(stat.count)?2:0} />{stat.suffix}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
