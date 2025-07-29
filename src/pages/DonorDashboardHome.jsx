import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../AuthProvider/AuthProvider';
import Table from '../Components/Table';
import axios from 'axios';
import Loading from '../Components/Loading';
import { QueryClient, useQuery } from '@tanstack/react-query';

const fetchRequests = async () => {

    const res = await axios.get('https://assignment-12-server-six-dusky.vercel.app/donationRequests');
    return res.data;
};

const DonorDashboardHome = ({  role }) => {

    const { user } = useContext(AuthContext);
    const userName = user?.displayName || 'Donor';

    const { data: datas = [], isLoading } = useQuery({
        queryKey: ['donationRequests'],
        queryFn: fetchRequests,
    });
 
    const recentRequests = datas.filter(req => req.email === user.email).slice(0, 3);

    const handleCancelByDoner = async (id) => {
        await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-status/${id}?status=Cancel`)
        QueryClient.invalidateQueries(['donationRequests']); // Refetch after delete
    };
    const handleDoneByDoner =  (id) => {
        // console.log(id);
        // await axios.patch(`http://localhost:5000/update-status/${id}?status=Done`)
        // QueryClient.invalidateQueries(['donationRequests']); // Refetch after delete
    };
    

    if(isLoading) return <Loading></Loading>
    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-6">Welcome, {userName}!</h1>

            {recentRequests ? (
                <div className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4">Your Recent Donation Requests</h2>
                    <div className="overflow-x-auto">
                        <table className="table">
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
                                    <Table key={request._id}  
                                    role={role}
                                    test={'test'}
                                    handleDoneByDoner={handleDoneByDoner}
                                    handleCancelByDoner={handleCancelByDoner}
                                     request={request} />
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="text-center mt-4">
                        <Link to="/dashboard/my-donation-requests" className="btn btn-secondary">
                            View All My Requests
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="alert alert-info">
                    You have not made any donation requests yet.
                </div>
            )}

            <div className="mt-8">
                <Link to="/dashboard/create-donation-request" className="btn btn-accent">
                    Create New Donation Request
                </Link>
            </div>
        </div>
    );
};

export default DonorDashboardHome;
