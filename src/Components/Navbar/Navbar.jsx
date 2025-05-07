import React from 'react';
import NavbarOption from './NavbarOption';

const Navbar = () => {
	return (
		<div className='flex w-11/12 mx-auto justify-between items-center my-3 '>
			<h1 className='font-bold text-3xl text-green-700'> Pay Bills</h1>
			<NavbarOption/>
			<div className='flex gap-2'>
				<button className='btn btn-success'>Register</button>
				<button className='btn btn-success'>Login</button>
			</div>
		</div>
	);
};

export default Navbar;