import React from 'react';
import Banner from '../Components/Banner';
import Featured from '../Components/Featured';
import ContactUs from '../Components/ContactUs';
import UpcomingCamps from '../Components/UpcomingCamps';
import DonationProcess from '../Components/DonationProcess';
import Testimonials from '../Components/Testimonials';
import BlogHighlights from '../Components/BlogHighlights';
import BecomeADonor from '../Components/BecomeADonor';

const Home = () => {
    return (
        <div>
            <Banner />
            <Featured />
            <UpcomingCamps />
            <DonationProcess />
            <Testimonials />
            <BlogHighlights />
            <BecomeADonor />
            <ContactUs />
        </div>
    );
};

export default Home;
