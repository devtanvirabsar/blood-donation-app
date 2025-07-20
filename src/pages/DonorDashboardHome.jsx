import React, { use, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../AuthProvider/AuthProvider';

const DonorDashboardHome = () => {
    const [recentRequests, setRecentRequests] = useState([]);
    const {user} = use(AuthContext)
    // This will log the user object from AuthContext
    const userName = user?.displayName ||'null'

    useEffect(() => {
        // In a real application, you would fetch requests specific to the logged-in user
        fetch('/donationRequests.json')
            .then(res => res.json())
            .then(data => {
                // Filter for requests made by this user and take the latest 3
                const userRequests = data.filter(req => req.requester_name === userName);
                setRecentRequests(userRequests.slice(0, 3));
            });
    }, [userName]);

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-6">Welcome, {userName}!</h1>

            {recentRequests.length > 0 ? (
                <div className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4">Your Recent Donation Requests</h2>
                    <div className="overflow-x-auto">
                        <table className="table ">
                            <thead>
                                <tr>
                                    <th>Recipient Name</th>
                                    <th>Location</th>
                                    <th>Date</th>
                                    <th>Time</th>
                                    <th>Blood Group</th>
                                    <th>Status</th>
                                    <th>Donor Info</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentRequests.map(request => (
                                    <tr key={request.id}>
                                        <td>{request.recipient_name}</td>
                                        <td>{request.recipient_district}, {request.recipient_upazila}</td>
                                        <td>{request.donation_date}</td>
                                        <td>{request.donation_time}</td>
                                        <td>{request.blood_group}</td>
                                        <td>{request.status}</td>
                                        <td>
                                            {request.status === 'inprogress' && request.donor_name ? (
                                                `Name: ${request.donor_name}, Email: ${request.donor_email}`
                                            ) : (
                                                'N/A'
                                            )}
                                        </td>
                                        <td>
                                            <div className="flex gap-2">
                                                <button className="btn btn-sm btn-info">Edit</button>
                                                <button className="btn btn-sm btn-error">Delete</button>
                                                <Link to={`/dashboard/donation-request/${request.id}`} className="btn btn-sm btn-primary">View</Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="text-center mt-4">
                        <Link to="/dashboard/my-donation-requests" className="btn btn-secondary">View All My Requests</Link>
                    </div>
                </div>
            ) : (
                <div className="alert alert-info">
                    You have not made any donation requests yet.
                </div>
            )}

            <div className="mt-8">
                <Link to="/dashboard/create-donation-request" className="btn btn-accent">Create New Donation Request</Link>
            </div>
        </div>
    );
};

export default DonorDashboardHome;
