import React, { useContext, useEffect, useState } from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import { AuthContext } from '../AuthProvider/AuthProvider';
import Table from '../Components/Table';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const MyDonationRequests = () => {
    const data = useLoaderData();
    const { user } = useContext(AuthContext);
    const [allRequests, setAllRequests] = useState([]);
    const [filteredRequests, setFilteredRequests] = useState([]);
    const [filterStatus, setFilterStatus] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const requestsPerPage = 5;

    const {data: request} = useQuery({
        queryKey: ['donationRequests', user?.email],
        queryFn: async () =>{
            const res = await axios.get('http://localhost:5000/donationRequests');
            return res.data;
        }
    })
    console.log(request, 'hello');

    useEffect(() => {
        if (user?.displayName) {
            const userRequests = data.filter(req => req.name === user.displayName);
            setAllRequests(userRequests);
            setFilteredRequests(userRequests);
        }
    }, [data, user?.displayName]);

    useEffect(() => {
        if (filterStatus === 'all') {
            setFilteredRequests(allRequests);
        } else {
            setFilteredRequests(allRequests.filter(req => req.status === filterStatus));
        }
        setCurrentPage(1);
    }, [filterStatus, allRequests]);

    const indexOfLastRequest = currentPage * requestsPerPage;
    const indexOfFirstRequest = indexOfLastRequest - requestsPerPage;
    const currentRequests = filteredRequests.slice(indexOfFirstRequest, indexOfLastRequest);
    const totalPages = Math.ceil(filteredRequests.length / requestsPerPage);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-6">My Donation Requests</h1>

            <div className="mb-4">
                <label htmlFor="filterStatus" className="label-text mr-2">Filter by Status:</label>
                <select
                    id="filterStatus"
                    className="select select-bordered"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                >
                    <option value="all">All</option>
                    <option value="pending">Pending</option>
                    <option value="inprogress">In Progress</option>
                    <option value="done">Done</option>
                    <option value="canceled">Canceled</option>
                </select>
            </div>

            {currentRequests.length > 0 ? (
                <div className="overflow-x-auto mb-4">
                    <table className="table w-full">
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
                            {currentRequests.map(request => <Table key={request._id} request={request}></Table>)}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="alert alert-info">
                    No donation requests found for the selected filter.
                </div>
            )}

            <div className="flex justify-center gap-2">
                {[...Array(totalPages).keys()].map(number => (
                    <button
                        key={number + 1}
                        onClick={() => paginate(number + 1)}
                        className={`btn ${currentPage === number + 1 ? 'btn-active' : ''}`}
                    >
                        {number + 1}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default MyDonationRequests;
