import axios from 'axios';
import React from 'react';
import Tr from '../Components/Tr';
import { QueryClient, useQuery, useQueryClient } from '@tanstack/react-query';
import Loading from '../Components/Loading';

const AllUsers = () => {
    const queryClient = useQueryClient();

    const { data: users = [], isLoading } = useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const res = await axios.get('http://localhost:5000/users');
            return res.data
        }
    })


    const handleBlock = async (id) => {
        const action = 'block'
        const res = await axios.patch(`http://localhost:5000/update-action?action=${action}&id=${id}`)
        console.log(res.data);
        queryClient.invalidateQueries(['users']);
    };

    const handleUnblock = async (id) => {
        const action = 'active'
        const res = await axios.patch(`http://localhost:5000/update-action?action=${action}&id=${id}`)
        console.log(res.data);
        queryClient.invalidateQueries(['users']);
    };

    const handleMakeVolunteer = async (id, role) => {
        const res = await axios.patch(`http://localhost:5000/update-role?role=${role}&id=${id}`)
        console.log(res.data);
        queryClient.invalidateQueries(['users']);
    }

    const handleMakeAdmin = async (id) => {
        const role = 'admin'
        const res = await axios.patch(`http://localhost:5000/update-role?role=${role}&id=${id}`)
        console.log(res.data);
        queryClient.invalidateQueries(['users']);
    };

    if (isLoading) return <Loading></Loading>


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
                                key={user._id}
                                handleMakeVolunteer={handleMakeVolunteer}
                                handleMakeAdmin={handleMakeAdmin}
                                handleBlock={handleBlock}
                                handleUnblock={handleUnblock}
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
