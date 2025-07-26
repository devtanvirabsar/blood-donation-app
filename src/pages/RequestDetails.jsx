
import React from 'react';
import { FaUser, FaMapMarkerAlt, FaTint, FaCalendarAlt, FaClock } from 'react-icons/fa';

const RequestDetails = () => {
  // Fake data for demonstration
  const requestDetails = {
    recipientName: 'John Doe',
    bloodGroup: 'A+',
    location: 'Dhaka Medical College, Dhaka',
    fullAddress: 'Dhaka Medical College Hospital, 100 Ramna, Dhaka 1000',
    date: '2024-08-15',
    time: '10:00 AM',
    reason: 'Scheduled for a major heart surgery and requires immediate blood transfusion. Your help can save a life.',
    contact: '+8801712345678'
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-cover bg-center h-48" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1582719478212-c857e5400ce3?q=80&w=2070&auto=format&fit=crop')" }}>
          <div className="flex items-center justify-center h-full bg-black bg-opacity-50">
            <h1 className="text-4xl font-bold text-white text-center">Donation Request Details</h1>
          </div>
        </div>
        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-6 border-b-2 border-gray-100">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="p-4 bg-red-100 rounded-full">
                <FaTint className="text-4xl text-red-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Recipient Name</p>
                <h2 className="text-2xl font-bold text-gray-800">{requestDetails.recipientName}</h2>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-600">Required Blood Group</p>
              <p className="text-5xl font-extrabold text-red-500">{requestDetails.bloodGroup}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-4 text-gray-700 border-b pb-2">Details</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <FaMapMarkerAlt className="text-red-500 mr-3" />
                  <span><span className="font-semibold">Location:</span> {requestDetails.location}</span>
                </div>
                <div className="flex items-center">
                  <FaCalendarAlt className="text-red-500 mr-3" />
                  <span><span className="font-semibold">Date:</span> {requestDetails.date}</span>
                </div>
                <div className="flex items-center">
                  <FaClock className="text-red-500 mr-3" />
                  <span><span className="font-semibold">Time:</span> {requestDetails.time}</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
               <h3 className="font-bold text-lg mb-4 text-gray-700 border-b pb-2">Reason for Donation</h3>
               <p className="text-gray-600">{requestDetails.reason}</p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <button className="btn btn-primary btn-lg w-full md:w-auto">
              Donate Now
            </button>
            <p className="text-xs text-gray-500 mt-2">You will be redirected to a page with contact information.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestDetails;
