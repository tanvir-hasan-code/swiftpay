import React, { use } from 'react';
import { AuthContext } from '../../firebaseAuth/AuthContext';
import MySlider from './MySlider ';


const Banner = () => {

  const { loading } = use(AuthContext);
  if (loading) {
    return <span className='loading loading-spinner text-accent flex mx-auto size-10  items-center '></span>
  }


	return (
    <div >
      <MySlider/>
    </div>
	);
};

export default Banner;