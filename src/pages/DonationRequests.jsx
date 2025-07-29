
import React from 'react';
import DonationCard from '../Components/DonationCard';
import { useLoaderData } from 'react-router';



const DonationRequests = () => {
  const donationRequests = useLoaderData()
  
  const pendingReq = donationRequests.filter(req => req.status === 'pending')
 
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center my-8">Pending Blood Donation Requests</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pendingReq.map((request, index) => <DonationCard key={index} request={request}></DonationCard>)}
      </div>
    </div>
  );
};

export default DonationRequests;
