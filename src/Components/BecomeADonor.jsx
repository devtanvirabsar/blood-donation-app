import React from 'react';

const BecomeADonor = () => {
    return (
        <div className="bg-red-500">
            <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                    <span className="block">Become a Lifesaver Today</span>
                </h2>
                <p className="mt-4 text-lg leading-6 text-red-100">
                    Your donation can save up to three lives. Join our community of heroes and make a difference.
                </p>
                <a href="/registration" className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-red-600 bg-white hover:bg-red-50 sm:w-auto">
                    Register to Donate
                </a>
            </div>
        </div>
    );
};

export default BecomeADonor;
