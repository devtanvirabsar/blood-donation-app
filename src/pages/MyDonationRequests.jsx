import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../AuthProvider/AuthProvider';
import Table from '../Components/Table';
import { QueryClient, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import Loading from '../Components/Loading';


const MyDonationRequests = () => {

    const { user } = useContext(AuthContext);
    const [allRequests, setAllRequests] = useState([]);
    const [filteredRequests, setFilteredRequests] = useState([]);
    const [filterStatus, setFilterStatus] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const requestsPerPage = 5;
    const [role, setRole] = useState('')
 const queryClient = useQueryClient();

    const { data: request = [], isLoading } = useQuery({
        queryKey: ['donationRequests'],
        queryFn: async () => {
            const res = await axios.get('https://assignment-12-server-six-dusky.vercel.app/donationRequests');
            return res.data;
        }
    })

   

    useEffect(() => {
        if (filterStatus === 'all') {
            setFilteredRequests(allRequests);
        } else {
            setFilteredRequests(allRequests.filter(req => req.status === filterStatus));
        }
        setCurrentPage(1);
    }, [filterStatus, allRequests]);

    useEffect(() => {
        axios.get(`https://assignment-12-server-six-dusky.vercel.app/user?email=${user?.email}`)
        .then(res =>{
            setRole(res.data.role);
        })
        const userRequests = request.filter(req => req.email === user.email)
        setAllRequests(userRequests);
    }, [user, request,role])

    const indexOfLastRequest = currentPage * requestsPerPage;
    const indexOfFirstRequest = indexOfLastRequest - requestsPerPage;
    const currentRequests = filteredRequests.slice(indexOfFirstRequest, indexOfLastRequest);
    const totalPages = Math.ceil(filteredRequests.length / requestsPerPage);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);
    
     const handleDone = async (id) =>{
        await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-status/${id}?status=Done`)
        queryClient.invalidateQueries(['donationRequests']);
        
    }
    const handlecancel = async(id )=>{
       await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-status/${id}?status=Cancel`)
        queryClient.invalidateQueries(['donationRequests']);
    }

    if (isLoading) return <Loading></Loading>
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
                            {currentRequests.map(request => <Table role={role} key={request._id}
                             request={request} handleDone={handleDone} handlecancel={handlecancel}
                            ></Table>)}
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
