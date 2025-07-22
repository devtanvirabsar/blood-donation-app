import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Tr from '../Components/Tr';

const AllUsers = () => {
    const [user, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [filterStatus, setFilterStatus] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 5; // Number of users per page

    useEffect(() => {
        axios.get('http://localhost:5000/users')
            .then((res) => {
                const data = res.data;
                setUsers(data);
                setFilteredUsers(data);
            })
    }, []);

    useEffect(() => {
        if (filterStatus === 'all') {
            setFilteredUsers(user);
        } else {
            setFilteredUsers(user.filter(user => user.status === filterStatus));
        }
        setCurrentPage(1); // Reset to first page on filter change
    }, [filterStatus, user]);

    // Pagination logic
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
    const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const handleBlockUnblock = (userId) => {
        // In a real application, you would send a request to update user status
        console.log(`User ${userId} status changed to`);
       
    };

    const handleMakeVolunteer = (userId) => {

        console.log(`User ${userId} made volunteer`);
    };

    const handleMakeAdmin = (userId) => {
        // In a real application, you would send a request to update user role
        console.log(`User ${userId} made admin`);
    };

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-6">All Users</h1>

            <div className="mb-4">
                <label htmlFor="filterStatus" className="label-text mr-2">Filter by Status:</label>
                <select
                    id="filterStatus"
                    className="select select-bordered"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                >
                    <option value="all">All</option>
                    <option value="active">Active</option>
                    <option value="blocked">Blocked</option>
                </select>
            </div>

            {currentUsers.length > 0 ? (
                <div className="overflow-x-auto mb-4">
                    <table className="table w-full">
                        <thead>
                            <tr>
                                <th>Avatar</th>
                                <th>Email</th>
                                <th>Name</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentUsers.map(user => <Tr user={user} 
                            handleMakeVolunteer={handleMakeVolunteer} 
                            handleMakeAdmin={handleMakeAdmin}
                            handleBlockUnblock={handleBlockUnblock}
                            ></Tr>)}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="alert alert-info">
                    No users found for the selected filter.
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

export default AllUsers;
