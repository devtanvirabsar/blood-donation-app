import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';

const MyDonationRequests = () => {
    const [allRequests, setAllRequests] = useState([]);
    const [filteredRequests, setFilteredRequests] = useState([]);
    const [filterStatus, setFilterStatus] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const requestsPerPage = 5; // Number of requests per page
    const userName = "John Doe"; // This should come from authenticated user context

    useEffect(() => {
        fetch('/donationRequests.json')
            .then(res => res.json())
            .then(data => {
                const userRequests = data.filter(req => req.requester_name === userName);
                setAllRequests(userRequests);
                setFilteredRequests(userRequests);
            });
    }, [userName]);

    useEffect(() => {
        if (filterStatus === 'all') {
            setFilteredRequests(allRequests);
        } else {
            setFilteredRequests(allRequests.filter(req => req.status === filterStatus));
        }
        setCurrentPage(1); // Reset to first page on filter change
    }, [filterStatus, allRequests]);

    // Pagination logic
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
                            {currentRequests.map(request => (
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
            ) : (
                <div className="alert alert-info">
                    No donation requests found for the selected filter.
                </div>
            )}

            {/* Pagination Controls */}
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
