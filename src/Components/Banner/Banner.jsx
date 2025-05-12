import React, { use } from 'react';
import { AuthContext } from '../../firebaseAuth/AuthContext';
import MySlider from './MySlider ';


const Banner = () => {

  const { loading } = use(AuthContext);
  if (loading) {
    return <span className='loading loading-spinner text-accent flex mx-auto size-10  items-center min-h-screen'></span>
  }


	return (
    <div className='min-h-screen'>
      <MySlider/>
    </div>
	);
};

export default Banner;