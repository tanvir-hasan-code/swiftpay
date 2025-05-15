import React from 'react';

import Banner from '../Banner/Banner';
import OrganizationSlider from '../Organizations/OrganizationSlider';
import OurServices from '../OurServices/OurServices';
import UserReview from '../UserReview/UserReview';
import FAQSection from '../FAQ/FAQSection';
import CallToAction from '../CallToAction/CallToAction';
const Home = () => {
  return (
    <div className='min-h-screen'>
      <Banner/>
      <OrganizationSlider />
      <OurServices />
      <UserReview />
      <FAQSection/>
      <CallToAction/>
    </div>
  );
};

export default Home;
