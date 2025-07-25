import React from 'react';
import { useLoaderData } from 'react-router';
import Table from './Table';

const AllDonationReq = () => {
    const currentRequests = useLoaderData()
    
    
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
                            {currentRequests.map(request => <Table key={request._id}
                             request={request}></Table>)}
                        </tbody>
                    </table>
    );
};

export default AllDonationReq;