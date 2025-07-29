import axios from 'axios';
import React, { useEffect, useState } from 'react';

const AdminDashboardHome = () => {
    const [totalUsers, setTotalUsers] = useState(0);
    const [totalDonationRequests, setTotalDonationRequests] = useState(0);
    const totalFunding = 12345; // Fake data for total funding
    const userName = "Admin User"; // This should come from authenticated user context

    useEffect(() => {
        // Fetch total users
        axios.get('https://assignment-12-server-six-dusky.vercel.app/users')
        .then(res =>{
            const user = res.data
            const donor = user.filter(u => u.role === 'donor')
            setTotalUsers(donor.length);
        })
        
        axios.get('https://assignment-12-server-six-dusky.vercel.app/donationRequests')
        .then(res => {
            setTotalDonationRequests(res.data.length);
        })
        // Fetch total donation requests
        
    }, []);

    return (
        <div className="p-4 ">
            <h1 className="text-3xl font-bold mb-6">Welcome, {userName}!</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="stats shadow">
                    <div className="stat">
                        <div className="stat-figure text-primary">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                        </div>
                        <div className="stat-title">Total Donors</div>
                        <div className="stat-value text-primary">{totalUsers}</div>
                    </div>
                </div>

                <div className="stats shadow">
                    <div className="stat">
                        <div className="stat-figure text-secondary">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                        </div>
                        <div className="stat-title">Total Funding</div>
                        <div className="stat-value text-secondary">${totalFunding}</div>
                    </div>
                </div>

                <div className="stats shadow">
                    <div className="stat">
                        <div className="stat-figure text-accent">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>
                        </div>
                        <div className="stat-title">Total Requests</div>
                        <div className="stat-value text-accent">{totalDonationRequests}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboardHome;
