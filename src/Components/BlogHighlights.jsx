import React from 'react';

const BlogHighlights = () => {
    return (
        <div className="py-12 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        From Our Blog
                    </h2>
                    <p className="mt-4 text-lg text-gray-500">
                        Check out our latest articles and stories.
                    </p>
                </div>
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Placeholder for blog cards */}
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-bold text-gray-900">The Benefits of Donating Blood</h3>
                        <p className="mt-2 text-gray-600">Discover the health benefits for you and the life-saving impact for others.</p>
                        <button className="mt-4 text-red-500 font-bold">Read More</button>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-bold text-gray-900">A Donor's Story: My First Time</h3>
                        <p className="mt-2 text-gray-600">Read about a first-hand experience of donating blood and what to expect.</p>
                        <button className="mt-4 text-red-500 font-bold">Read More</button>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-bold text-gray-900">How Your Donation is Used</h3>
                        <p className="mt-2 text-gray-600">Learn about the journey of your blood donation from the moment it's given.</p>
                        <button className="mt-4 text-red-500 font-bold">Read More</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogHighlights;
