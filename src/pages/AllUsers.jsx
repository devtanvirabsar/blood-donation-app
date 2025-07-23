import axios from 'axios';
import React from 'react';
import Tr from '../Components/Tr';
import {  useQuery } from '@tanstack/react-query';
import Loading from '../Components/Loading';

const AllUsers = () => {
   

    const {data: users = [], isLoading} = useQuery({
        queryKey: ['users'],
        queryFn: async () =>{
          const res =  await axios.get('http://localhost:5000/users');
          return res.data
        }
    })



    // Pagination logic
    // const indexOfLastUser = currentPage * usersPerPage;
    // const indexOfFirstUser = indexOfLastUser - usersPerPage;
    // const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
    // const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
    // const paginate = (pageNumber) => setCurrentPage(pageNumber);

    // const handleBlockUnblock = (userId) => {
    //     // In a real application, you would send a request to update user status
    //     console.log(`User ${userId} status changed to`);

    // };

    // const handleMakeVolunteer = (userId) => {

    //     console.log(`User ${userId} made volunteer`);
    // };

    // const handleMakeAdmin = (userId) => {
    //     // In a real application, you would send a request to update user role
    //     console.log(`User ${userId} made admin`);
    // };

    if(isLoading) return <Loading></Loading>


    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-6">All Users</h1>

            <div className="mb-4">
                <label htmlFor="filterStatus" className="label-text mr-2">Filter by Status:</label>
                <select
                    id="filterStatus"
                    className="select select-bordered"
                   
                >
                    <option value="all">All</option>
                    <option value="active">Active</option>
                    <option value="blocked">Blocked</option>
                </select>
            </div>

            {users.length > 0 ? (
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
                            {users.map(user => <Tr user={user}
                                // handleMakeVolunteer={handleMakeVolunteer}
                                // handleMakeAdmin={handleMakeAdmin}
                                // handleBlockUnblock={handleBlockUnblock}
                            ></Tr>)}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="alert alert-info">
                    No users found for the selected filter.
                </div>
            )}

            
        </div>
    );
};

export default AllUsers;
