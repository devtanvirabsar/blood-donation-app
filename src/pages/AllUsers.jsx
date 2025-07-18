import React, { useEffect, useState } from 'react';

const AllUsers = () => {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [filterStatus, setFilterStatus] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 5; // Number of users per page

    useEffect(() => {
        fetch('/users.json')
            .then(res => res.json())
            .then(data => {
                setUsers(data);
                setFilteredUsers(data);
            });
    }, []);

    useEffect(() => {
        if (filterStatus === 'all') {
            setFilteredUsers(users);
        } else {
            setFilteredUsers(users.filter(user => user.status === filterStatus));
        }
        setCurrentPage(1); // Reset to first page on filter change
    }, [filterStatus, users]);

    // Pagination logic
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

    const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const handleBlockUnblock = (userId, currentStatus) => {
        // In a real application, you would send a request to update user status
        console.log(`User ${userId} status changed to ${currentStatus === 'active' ? 'blocked' : 'active'}`);
        setUsers(prevUsers => prevUsers.map(user =>
            user.id === userId ? { ...user, status: currentStatus === 'active' ? 'blocked' : 'active' } : user
        ));
    };

    const handleMakeVolunteer = (userId) => {
        // In a real application, you would send a request to update user role
        console.log(`User ${userId} made volunteer`);
        setUsers(prevUsers => prevUsers.map(user =>
            user.id === userId ? { ...user, role: 'volunteer' } : user
        ));
    };

    const handleMakeAdmin = (userId) => {
        // In a real application, you would send a request to update user role
        console.log(`User ${userId} made admin`);
        setUsers(prevUsers => prevUsers.map(user =>
            user.id === userId ? { ...user, role: 'admin' } : user
        ));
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
                            {currentUsers.map(user => (
                                <tr key={user.id}>
                                    <td>
                                        <div className="avatar">
                                            <div className="w-10 h-10 rounded-full">
                                                <img src={user.avatar} alt="User Avatar" />
                                            </div>
                                        </div>
                                    </td>
                                    <td>{user.email}</td>
                                    <td>{user.name}</td>
                                    <td>{user.role}</td>
                                    <td>{user.status}</td>
                                    <td>
                                        <div className="dropdown dropdown-end">
                                            <div tabIndex={0} role="button" className="btn btn-sm">Actions</div>
                                            <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
                                                <li>
                                                    <button
                                                        onClick={() => handleBlockUnblock(user.id, user.status)}
                                                        className="btn btn-sm btn-warning"
                                                    >
                                                        {user.status === 'active' ? 'Block' : 'Unblock'}
                                                    </button>
                                                </li>
                                                {user.role === 'donor' && (
                                                    <li>
                                                        <button
                                                            onClick={() => handleMakeVolunteer(user.id)}
                                                            className="btn btn-sm btn-info"
                                                        >
                                                            Make Volunteer
                                                        </button>
                                                    </li>
                                                )}
                                                {(user.role === 'donor' || user.role === 'volunteer') && (
                                                    <li>
                                                        <button
                                                            onClick={() => handleMakeAdmin(user.id)}
                                                            className="btn btn-sm btn-success"
                                                        >
                                                            Make Admin
                                                        </button>
                                                    </li>
                                                )}
                                            </ul>
                                        </div>
                                    </td>
                                </tr>
                            ))}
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
