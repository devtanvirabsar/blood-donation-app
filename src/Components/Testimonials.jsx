import React from 'react';

const Testimonials = () => {
    return (
        <div className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Voices of Our Community
                    </h2>
                    <p className="mt-4 text-lg text-gray-500">
                        Hear from our donors and the lives they've changed.
                    </p>
                </div>
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="bg-gray-100 p-6 rounded-lg">
                        <p className="text-gray-600">"I've been a regular donor for years. It's a simple way to make a huge impact. The process is always smooth and the staff are wonderful."</p>
                        <p className="mt-4 font-bold text-gray-900">- John Doe, Donor</p>
                    </div>
                    <div className="bg-gray-100 p-6 rounded-lg">
                        <p className="text-gray-600">"My son needed an urgent transfusion. Thanks to a selfless donor, he's healthy and happy today. I can't thank you enough."</p>
                        <p className="mt-4 font-bold text-gray-900">- Jane Smith, Recipient's Mother</p>
                    </div>
                    <div className="bg-gray-100 p-6 rounded-lg">
                        <p className="text-gray-600">"Donating blood is a small act of kindness that saves lives. I encourage everyone who can to donate."</p>
                        <p className="mt-4 font-bold text-gray-900">- Peter Jones, Donor</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Testimonials;
