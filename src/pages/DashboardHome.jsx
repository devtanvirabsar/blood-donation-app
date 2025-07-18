import React from 'react';
import { AuthContext } from '../AuthProvider/AuthContext';
import DonorDashboardHome from './DonorDashboardHome';
import AdminDashboardHome from './AdminDashboardHome';

const DashboardHome = () => {
    // const { user } = use(AuthContext); , { use }

    const user = {
        role: 'donor', // This should be replaced with actual user data from context
        // other user properties can be added here
    }

    if (!user) {
        return <div className="text-center py-12">Loading user data...</div>;
    }

    switch (user.role) {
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
