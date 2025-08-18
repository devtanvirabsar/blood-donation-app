import React from 'react';

const DonationProcess = () => {
    return (
        <div className="py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold sm:text-4xl">
                        The Donation Process
                    </h2>
                    <p className="mt-4 text-lg text-gray-500">
                        A simple 4-step process to make a difference.
                    </p>
                </div>
                <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                    <div className="p-6">
                        <div className="text-4xl text-red-500">1</div>
                        <h3 className="mt-4 text-xl font-bold ">Registration</h3>
                        <p className="mt-2 ">Fill out a quick form to ensure you are eligible to donate.</p>
                    </div>
                    <div className="p-6">
                        <div className="text-4xl text-red-500">2</div>
                        <h3 className="mt-4 text-xl font-bold ">Screening</h3>
                        <p className="mt-2 ">A mini-health check to ensure you are fit and well.</p>
                    </div>
                    <div className="p-6">
                        <div className="text-4xl text-red-500">3</div>
                        <h3 className="mt-4 text-xl font-bold ">Donation</h3>
                        <p className="mt-2 ">The actual blood donation process takes about 10-15 minutes.</p>
                    </div>
                    <div className="p-6">
                        <div className="text-4xl text-red-500">4</div>
                        <h3 className="mt-4 text-xl font-bold">Refreshments</h3>
                        <p className="mt-2">Enjoy some snacks and drinks to replenish your energy.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DonationProcess;
