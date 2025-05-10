import React from 'react';

const BillCard = ({bill}) => {
	const {bill_type, icon, organization, amount, due_date} = bill;
	return (
		<div className='w-11/12 mx-auto lg:flex border lg:p-5 items-center lg:my-5 rounded-2xl bg-base-200'>
			<div className=''>
				<img className='lg:w-[500px] lg:h-[200px] object-cover rounded-2xl' src={icon} alt="Bill-Company-Icon" />
			</div>
			<div className='lg:flex lg:w-full  lg:justify-between'>
			<h1 className='lg:font-bold lg:text-2xl lg:ml-5'>{organization}</h1>
			<p>{bill_type}</p>
			<p>Amount: <span className='font-bold'>{amount} $</span></p>
			<p>{due_date}</p>
			<button className='btn bg-green-500 text-white'>See Details</button>
			</div>
		</div>
	);
};

export default BillCard;