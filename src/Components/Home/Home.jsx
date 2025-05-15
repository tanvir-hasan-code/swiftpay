import React from 'react';

import Banner from '../Banner/Banner';
import OrganizationSlider from '../Organizations/OrganizationSlider';
import OurServices from '../OurServices/OurServices';
import UserReview from '../UserReview/UserReview';
import FAQSection from '../FAQ/FAQSection';
import HowItWork from '../HowItWork/HowItWork';
const Home = () => {
  return (
    <div className='min-h-screen'>
      <Banner/>
      <OrganizationSlider />
      <OurServices />
      <HowItWork/>
      <UserReview />
      <FAQSection/>
    </div>
  );
};

export default Home;
