import React from 'react';

const UpcomingCamps = () => {
    return (
        <div className="py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold  sm:text-4xl">
                        Upcoming Donation Camps
                    </h2>
                    <p className="mt-4 text-lg text-gray-500">
                        Join us in our mission to save lives. Find a camp near you.
                    </p>
                </div>
                <div className="mt-10">
                    {/* Placeholder for camp cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="bg-gray-100 p-6 rounded-lg">
                            <h3 className="text-xl font-bold text-gray-900">City Center Camp</h3>
                            <p className="mt-2 text-gray-600">Date: 25th August 2025</p>
                            <p className="mt-1 text-gray-600">Location: Downtown Community Hall</p>
                            {/* <button className="mt-4 bg-red-500 text-white py-2 px-4 rounded-lg">View Details</button> */}
                        </div>
                        <div className="bg-gray-100 p-6 rounded-lg">
                            <h3 className="text-xl font-bold text-gray-900">Greenwood Park Drive</h3>
                            <p className="mt-2 text-gray-600">Date: 30th August 2025</p>
                            <p className="mt-1 text-gray-600">Location: Greenwood Park</p>
                            {/* <button className="mt-4 bg-red-500 text-white py-2 px-4 rounded-lg">View Details</button> */}
                        </div>
                        <div className="bg-gray-100 p-6 rounded-lg">
                            <h3 className="text-xl font-bold text-gray-900">University Blood Drive</h3>
                            <p className="mt-2 text-gray-600">Date: 5th September 2025</p>
                            <p className="mt-1 text-gray-600">Location: State University Campus</p>
                            {/* <button className="mt-4 bg-red-500 text-white py-2 px-4 rounded-lg">View Details</button> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpcomingCamps;
