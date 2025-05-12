import React from 'react';

import Banner from '../Banner/Banner';
import OrganizationSlider from '../Organizations/OrganizationSlider';
const Home = () => {
  return (
    <div className='min-h-screen'>
      <Banner/>
      <OrganizationSlider/>
    </div>
  );
};

export default Home;
