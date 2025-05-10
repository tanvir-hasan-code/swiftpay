import React from 'react';
import { NavLink } from 'react-router';
import './NavbarOption.css'

const NavbarOption = () => {
	return (
		<div className='grid md:flex md:gap-4  text-xl'>
			<NavLink to={'/'}>Home</NavLink>
			<NavLink to={'/bills'}>Bills</NavLink>
			<NavLink to={'/profile'}>Profile</NavLink>
		</div>
	);
};

export default NavbarOption;