import React from 'react';
import { useLoaderData } from 'react-router';

const RequestDetailes = () => {
    const {blood_group,
        request_message,
        recipient_name,
        hospital_name,
        donation_time,
        name,
        email,
        full_address,
        recipient_upazila,
        recipient_district,
        donation_date
    } = useLoaderData();
  
    return (
        <div className="bg-gray-100 min-h-screen flex items-center justify-center">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col justify-between">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-800 mb-4">Urgent Blood Donation Request</h1>
                            <div className="flex items-center mb-6">
                                <span className="text-7xl font-bold text-red-500">{blood_group}</span>
                                <span className="text-xl text-gray-600 ml-4">Blood Needed</span>
                            </div>
                            <p className="text-gray-600 mb-6">{request_message}</p>
                        </div>
                        <button className="bg-red-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-red-600 transition-colors duration-300">
                            Donate Now
                        </button>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-lg">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Details</h2>
                        <div className="space-y-4">
                            <div className="flex items-center">
                                <svg className="w-6 h-6 text-red-500 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                <div>
                                    <p className="text-gray-600 font-semibold">Recipient</p>
                                    <p className="text-gray-800">{recipient_name}</p>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <svg className="w-6 h-6 text-red-500 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                <div>
                                    <p className="text-gray-600 font-semibold">Location</p>
                                    <p className="text-gray-800">{hospital_name}, {full_address}, {recipient_upazila}, {recipient_district}</p>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <svg className="w-6 h-6 text-red-500 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                <div>
                                    <p className="text-gray-600 font-semibold">Date & Time</p>
                                    <p className="text-gray-800">{donation_date} at {donation_time}</p>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <svg className="w-6 h-6 text-red-500 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" d="M16 12H8m4-4H9a3.37 3.37 0 0 0-3.37 3.37V12.63A3.37 3.37 0 0 0 9 16h2.25A3.37 3.37 0 0 0 14.62 12.63V9.37A3.37 3.37 0 0 0 11.25 6H8"></path></svg>
                                <div>
                                    <p className="text-gray-600 font-semibold">Donor</p>
                                    <p className="text-gray-800">{name} ({email})</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RequestDetailes;
