import React, { use, useEffect, useState } from 'react';
import Table from './Table';
import axios from 'axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import Loading from './Loading';
import { AuthContext } from '../AuthProvider/AuthProvider';

const fetchRequests = async () => {
    
    const res = await axios.get('http://localhost:5000/donationRequests');
    return res.data;
};
const AllDonationReq = () => {
    const [currentRole,setCurrentRole] = useState([])
    const {user} = use(AuthContext)
    const queryClient = useQueryClient();
    const { data: currentRequests = [], isLoading } = useQuery({
        queryKey: ['donationRequests'],
        queryFn: fetchRequests,
    });

 
    const handleDelete = async (id) => {
        
        await axios.delete(`http://localhost:5000/delete-request/${id}`);
        queryClient.invalidateQueries(['donationRequests']); // Refetch after delete
    };

    const handleProcess = async (id) => {
        await axios.patch(`http://localhost:5000/update-status/${id}?status=Inprocess`)
        queryClient.invalidateQueries(['donationRequests']); // Refetch after delete
    };
    const handleCancel = async (id) => {
        await axios.patch(`http://localhost:5000/update-status/${id}?status=pending`)
        queryClient.invalidateQueries(['donationRequests']); // Refetch after delete
    };
    

    useEffect(()=>{
        axios.get(`http://localhost:5000/user?email=${user?.email}`)
        .then(res => {
            setCurrentRole(res.data);
        })
    },[user])
    const role = currentRole.role
    if (isLoading) return <Loading></Loading>;

    return (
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
                {currentRequests.map(request => <Table
                    key={request._id}
                    request={request}
                    handleDelete={handleDelete}
                    role={role}
                    handleProcess={handleProcess}
                    handleCancel={handleCancel}
                    ></Table>)}
            </tbody>
        </table>
    );
};

export default AllDonationReq;