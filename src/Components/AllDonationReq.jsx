import React, { use, useEffect, useState } from 'react';
import Table from './Table';
import axios from 'axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import Loading from './Loading';
import { AuthContext } from '../AuthProvider/AuthProvider';
import Swal from 'sweetalert2';

const fetchRequests = async () => {

    const res = await axios.get('https://assignment-12-server-six-dusky.vercel.app/donationRequests');
    return res.data;
};
const AllDonationReq = () => {
    const [currentRole, setCurrentRole] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const { user } = use(AuthContext)
    const queryClient = useQueryClient();
    const { data: currentRequests = [], isLoading } = useQuery({
        queryKey: ['donationRequests'],
        queryFn: fetchRequests,
    });
    const PAGE_SIZE = 5

    const handleDelete = async (id) => {

        await axios.delete(`https://assignment-12-server-six-dusky.vercel.app/delete-request/${id}`)
            .then(res => {
                if (res.data) {
                    Swal.fire({
                        title: "Drag me!",
                        icon: "success",
                        draggable: true
                    });
                }
            });
        queryClient.invalidateQueries(['donationRequests']); // Refetch after delete
    };

    const handleProcess = async (id) => {
        await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-status/${id}?status=Inprocess`)
        .then(res => {
                if (res.data) {
                    Swal.fire({
                        title: "Drag me!",
                        icon: "success",
                        draggable: true
                    });
                }
            });
        queryClient.invalidateQueries(['donationRequests']); // Refetch after delete
    };
    const handleCancel = async (id) => {
        await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-status/${id}?status=Cancel`)
        .then(res => {
                if (res.data) {
                    Swal.fire({
                        title: "Drag me!",
                        icon: "success",
                        draggable: true
                    });
                }
            });
        queryClient.invalidateQueries(['donationRequests']); // Refetch after delete
    };
    const handleDone = async (id) => {
        await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-status/${id}?status=Done`)
        .then(res => {
                if (res.data) {
                    Swal.fire({
                        title: "Drag me!",
                        icon: "success",
                        draggable: true
                    });
                }
            });
        queryClient.invalidateQueries(['donationRequests']); // Refetch after delete
    };


    useEffect(() => {
        axios.get(`https://assignment-12-server-six-dusky.vercel.app/user?email=${user?.email}`)
            .then(res => {
                setCurrentRole(res.data);
            })
    }, [user])
    const role = currentRole.role
    if (isLoading) return <Loading></Loading>;
    const totalPages = Math.ceil(currentRequests.length / PAGE_SIZE);
    const paginatedRequests = currentRequests.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    return (
        <>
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
                    {paginatedRequests.map(request => (
                        <Table
                            key={request._id}
                            request={request}
                            handleDelete={handleDelete}
                            role={role}
                            handleProcess={handleProcess}
                            handleCancel={handleCancel}
                            handleDone={handleDone}
                        />
                    ))}
                </tbody>
            </table>
            <div className="flex justify-center mt-4 gap-2">
                <button
                    className="btn btn-sm"
                    onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                >
                    Prev
                </button>
                {[...Array(totalPages)].map((_, idx) => (
                    <button
                        key={idx}
                        className={`btn btn-sm ${currentPage === idx + 1 ? 'btn-primary' : ''}`}
                        onClick={() => setCurrentPage(idx + 1)}
                    >
                        {idx + 1}
                    </button>
                ))}
                <button
                    className="btn btn-sm"
                    onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                    disabled={currentPage === totalPages}
                >
                    Next
                </button>
            </div>
        </>

    );
};

export default AllDonationReq;