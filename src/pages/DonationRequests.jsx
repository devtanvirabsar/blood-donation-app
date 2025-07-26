
import React from 'react';

const donationRequests = [
  {
    recipientName: 'John Doe',
    location: 'Dhaka, Bangladesh',
    bloodGroup: 'A+',
    date: '2024-08-15',
    time: '10:00 AM',
  },
  {
    recipientName: 'Jane Smith',
    location: 'Chittagong, Bangladesh',
    bloodGroup: 'B+',
    date: '2024-08-16',
    time: '11:30 AM',
  },
  {
    recipientName: 'Peter Jones',
    location: 'Sylhet, Bangladesh',
    bloodGroup: 'O-',
    date: '2024-08-17',
    time: '2:00 PM',
  },
    {
    recipientName: 'Md. Rahim',
    location: 'Rajshahi, Bangladesh',
    bloodGroup: 'AB+',
    date: '2024-08-18',
    time: '4:00 PM',
  },
  {
    recipientName: 'Fatima Begum',
    location: 'Khulna, Bangladesh',
    bloodGroup: 'A-',
    date: '2024-08-19',
    time: '9:00 AM',
  },
  {
    recipientName: 'Suresh Das',
    location: 'Barisal, Bangladesh',
    bloodGroup: 'B-',
    date: '2024-08-20',
    time: '1:30 PM',
  },
];

const DonationRequests = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center my-8">Pending Blood Donation Requests</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {donationRequests.map((request, index) => (
          <div key={index} className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">{request.recipientName}</h2>
              <p><strong>Location:</strong> {request.location}</p>
              <p><strong>Blood Group:</strong> <span className="font-bold text-red-500">{request.bloodGroup}</span></p>
              <p><strong>Date:</strong> {request.date}</p>
              <p><strong>Time:</strong> {request.time}</p>
              <div className="card-actions justify-end">
                <button className="btn btn-primary">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonationRequests;
