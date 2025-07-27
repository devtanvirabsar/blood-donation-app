
import React from 'react';
import DonationCard from '../Components/DonationCard';
import { useLoaderData } from 'react-router';

// const donationRequests = [
//   {
//     recipientName: 'John Doe',
//     location: 'Dhaka, Bangladesh',
//     bloodGroup: 'A+',
//     date: '2024-08-15',
//     time: '10:00 AM',
//   },
//   {
//     recipientName: 'Jane Smith',
//     location: 'Chittagong, Bangladesh',
//     bloodGroup: 'B+',
//     date: '2024-08-16',
//     time: '11:30 AM',
//   },
//   {
//     recipientName: 'Peter Jones',
//     location: 'Sylhet, Bangladesh',
//     bloodGroup: 'O-',
//     date: '2024-08-17',
//     time: '2:00 PM',
//   },
//     {
//     recipientName: 'Md. Rahim',
//     location: 'Rajshahi, Bangladesh',
//     bloodGroup: 'AB+',
//     date: '2024-08-18',
//     time: '4:00 PM',
//   },
//   {
//     recipientName: 'Fatima Begum',
//     location: 'Khulna, Bangladesh',
//     bloodGroup: 'A-',
//     date: '2024-08-19',
//     time: '9:00 AM',
//   },
//   {
//     recipientName: 'Suresh Das',
//     location: 'Barisal, Bangladesh',
//     bloodGroup: 'B-',
//     date: '2024-08-20',
//     time: '1:30 PM',
//   },
// ];

const DonationRequests = () => {
  const donationRequests = useLoaderData()
  
  const pendingReq = donationRequests.filter(req => req.status === 'pending')
  console.log(pendingReq);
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
