import React, { useContext } from 'react';
import { NavLink } from 'react-router';
import './NavbarOption.css'
import { AuthContext } from '../../firebaseAuth/AuthContext';

const NavbarOption = () => {
	const { user } = useContext(AuthContext);
	return (
		<div className='grid md:flex md:gap-4  text-xl'>
			<NavLink to={'/'}>Home</NavLink>
			{user && <span className='grid md:flex md:gap-4'><NavLink to={'/bills'}>Bills</NavLink>
			<NavLink to={'/profile'}>My Profile</NavLink></span>}
		</div>
	);
};

export default NavbarOption;