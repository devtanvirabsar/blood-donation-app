import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../AuthProvider/AuthProvider';
import DonorDashboardHome from './DonorDashboardHome';
import AdminDashboardHome from './AdminDashboardHome';
import axios from 'axios';
import { useLoaderData } from 'react-router-dom';
import Loading from '../Components/Loading';


const DashboardHome = () => {
    const data = useLoaderData(); // Loader data from route
    const { user } = useContext(AuthContext); // Logged-in user info
    const [mainUser, setMainUser] = useState(null); // To store role-based user info
    const [role,setRole] = useState('')

    // Fetch user details (like role) from backend using email
    useEffect(() => {
        if (user?.email) {
            axios.get(`https://assignment-12-server-six-dusky.vercel.app/user?email=${user.email}`)
                .then(res => {
                    setMainUser(res.data);
                    setRole(res.data.role); // set user info (with role)
                })
                .catch(err => {
                    console.error('Error fetching user:', err);
                });
        }
    }, [user?.email]);

    // console.log(mainUser.role);

    // Show loading UI until user data comes
    if (!mainUser) {
        return <Loading />;
    }

    // Conditional rendering based on user role
    switch (mainUser.role) {
        case 'donor':
            return <DonorDashboardHome role={role} data={data} />;
        case 'admin':
        case 'volunteer':
            return <AdminDashboardHome />;
        default:
            return <div className="text-center py-12">Unauthorized access.</div>;
    }
};

export default DashboardHome;
