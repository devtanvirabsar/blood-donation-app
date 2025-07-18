import React, { useEffect, useState } from 'react';

const Featured = () => {
    const [featured, setFeatured] = useState([]);

    useEffect(() => {
        fetch('/featured.json')
            .then(res => res.json())
            .then(data => {
                setFeatured(data);
                console.log("Fetched featured data:", data);
            });
    }, []);

    return (
        <div className="py-12">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">Featured Campaigns</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featured.map(item => (
                        <div key={item.id} className="card bg-base-100 shadow-xl overflow-hidden">
                            <img src={item.image} alt={item.title} className="w-full h-48 object-cover block" />
                            <div className="card-body">
                                <h2 className="card-title">{item.title}</h2>
                                <p>{item.description}</p>
                                <div className="card-actions justify-end">
                                    <button className="btn btn-primary">Learn More</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Featured;
