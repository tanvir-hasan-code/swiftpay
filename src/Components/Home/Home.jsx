import React from 'react';
import BannerImage from '../../assets/Hero-image.jpg'
import { Link } from 'react-router';
const Home = () => {
  return (
    <div className='flex gap-3 bg-green-400  w-11/12 mx-auto p-5 rounded-2xl my-10'>
      <div className='max-w-2xl space-y-3 my-14'>
        <h1 className='text-4xl max-w-96 text-white font-semibold'>Make Payments in Just a Few Clicks</h1>
        <p className='text-gray-100'>Easily manage all your bills from one secure platform. With just a few clicks, complete your payments quickly and hassle-free. Save time, stay organized, and enjoy a seamless experience every time you pay. Simple, fast, and reliable.</p>
        <button className='btn'><Link to={'/bills'}>Bills</Link></button>
      </div>
      <div>
      <img className='border-3 rounded-3xl' src={BannerImage} alt="Banner-Image" />
      </div>
    </div>
  );
};

export default Home;
