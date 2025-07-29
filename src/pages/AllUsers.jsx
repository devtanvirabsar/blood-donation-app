import axios from 'axios';
import React, { use } from 'react';
import Tr from '../Components/Tr';
import { QueryClient, useQuery, useQueryClient } from '@tanstack/react-query';
import Loading from '../Components/Loading';
import { AuthContext } from '../AuthProvider/AuthProvider';
const AllUsers = () => {
    const { user } = use(AuthContext);
    const queryClient = useQueryClient();


    // const [filterStatus, setFilterStatus] = useState('all');
    // const [searchTerm, setSearchTerm] = useState('');

    const { data: users = [], isLoading } = useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const res = await axios.get('https://assignment-12-server-six-dusky.vercel.app/users');
            return res.data
        }
    })
const filtereduser = users.filter(u => u.email !== user.email)
//     useEffect(() => {
//         if (filterStatus === 'all') {
//             setFilterStatus(filtereduser);
//         } else {
//             setFilterStatus(users.filter(user => user.action === filterStatus));
//         }
//     }, [users, filtereduser]);

    

    const handleBlock = async (id) => {
        const action = 'block'
        await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-action?action=${action}&id=${id}`)
        queryClient.invalidateQueries(['users']);
    };

    const handleUnblock = async (id) => {
        const action = 'active'
        axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-action?action=${action}&id=${id}`)
        queryClient.invalidateQueries(['users']);
    };

    const handleMakeVolunteer = async (id, role) => {
        await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-role?role=${role}&id=${id}`)
        queryClient.invalidateQueries(['users']);
    }

    const handleMakeAdmin = async (id) => {
        const role = 'admin'
        await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-role?role=${role}&id=${id}`)
        queryClient.invalidateQueries(['users']);
    };

    const handleMakeDonor = async (id) => {
        const role = 'donor'
        await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-role?role=${role}&id=${id}`)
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
                    // value={filterStatus}
                    // onChange={(e) => setFilterStatus(e.target.value)}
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
                            {filtereduser.map(user =>
                                <Tr user={user}
                                    key={user._id}
                                    handleMakeVolunteer={handleMakeVolunteer}
                                    handleMakeAdmin={handleMakeAdmin}
                                    handleBlock={handleBlock}
                                    handleUnblock={handleUnblock}
                                    handleMakeDonor={handleMakeDonor}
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
