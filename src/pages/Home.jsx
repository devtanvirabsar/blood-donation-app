import React, { use } from 'react';
import Banner from '../Components/Banner';
import Featured from '../Components/Featured';
import ContactUs from '../Components/ContactUs';
import { AuthContext } from '../AuthProvider/AuthProvider';

const Home = () => {
     const {user} = use(AuthContext)
     console.log(user);
    return (
       
        <div>
            <Banner />
            <Featured />
            <ContactUs />
        </div>
    );
};

export default Home;
