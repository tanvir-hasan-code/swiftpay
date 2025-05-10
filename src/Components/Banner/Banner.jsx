import React from 'react';
import BannerImage from '../../assets/Hero-image.jpg'
import { Link } from 'react-router';

const Banner = () => {
	return (
		<div className='grid md:flex gap-3 bg-green-400  w-11/12 mx-auto p-5 rounded-2xl my-4 md:my-5 lg:my-10'>
      <div className=' lg:max-w-2xl space-y-2 md:space-y-3 lg:space-y-5 lg:my-14'>
        <h1 className='text-xl text-center md:text-start md:text-2xl lg:text-4xl max-w-96 text-white font-semibold'>Make Payments in Just a Few Clicks</h1>
        <p className='text-gray-100 text-xs lg:text-[1rem] text-center md:text-start'>Easily manage all your bills from one secure platform. With just a few clicks, complete your payments quickly and hassle-free. Save time, stay organized, and enjoy a seamless experience every time you pay. Simple, fast, and reliable.</p>
        <button className='btn flex mx-auto md:ml-0'><Link to={'/bills'}>Bills</Link></button>
      </div>
      <div>
      <img className='border-3 rounded-3xl' src={BannerImage} alt="Banner-Image" />
      </div>
    </div>
	);
};

export default Banner;