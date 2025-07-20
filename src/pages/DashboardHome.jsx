import React, { use, useState } from 'react';
import { AuthContext } from '../AuthProvider/AuthProvider';
import DonorDashboardHome from './DonorDashboardHome';
import AdminDashboardHome from './AdminDashboardHome';
import axios from 'axios';

const DashboardHome = () => {
    const { user } = use(AuthContext);
    const [mainUser, setMainUser] = useState(null);
  
    
        axios.get(`http://localhost:5000/user?email=${user?.email}`)
            .then((res) => {
                setMainUser(res.data);
            })
    
    if (!mainUser) {
        return <div className="text-center py-12">Loading user data...</div>;
    }

    switch (mainUser.role) {
        case 'donor':
            return <DonorDashboardHome />;
        case 'admin':
        case 'volunteer': // Volunteer dashboard is same as admin dashboard home
            return <AdminDashboardHome />;
        default:
            return <div className="text-center py-12">Unauthorized access.</div>;
    }
};

export default DashboardHome;
