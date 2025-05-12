import React from 'react';
import { useNavigate } from 'react-router';




const BillCard = ({ bill }) => {
	const navigate = useNavigate();
	const {bill_type, icon, organization, amount, due_date} = bill;


	const handleSeeDetails = (id) => {
		navigate(`/bill-details/${id}`)
	}

	return (
		<div className='w-11/12 mx-auto md:flex gap-5 border lg:p-5 items-center  rounded-2xl bg-base-200'>
			<div className='md:w-[50%]'>
				<img className='w-full h-[200px] lg:w-[500px] lg:h-[200px] md:w-[300px] md:h-[200px] object-cover rounded-2xl' src={icon} alt="Bill-Company-Icon" />
			</div>
			<div className='grid grid-cols-2 md:flex md:flex-col lg:flex-row md:items-start lg:flex md:w-[50%] lg:w-full space-y-3 p-3  lg:justify-between lg:items-center'>
			<h1 className='font-bold md:text-xl lg:text-2xl lg:ml-5 lg:pr-2'>{organization}</h1>
			<p className='lg:px-3'>{bill_type}</p>
				<p>Amount: <span className='font-bold md:ml-2'>{amount} $</span></p>
			<p>{due_date}</p>
			<button onClick={()=>{handleSeeDetails(bill.id)}} className='btn w-full col-span-2 lg:w-fit bg-green-500 text-white'>See Details</button>
			</div>
		</div>
	);
};

export default BillCard;