import React from 'react';
import { Link } from 'react-router-dom';

const Banner = () => {
    return (
        <div className="hero min-h-screen" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)'}}>
            <div className="hero-overlay bg-opacity-60"></div>
            <div className="hero-content text-center text-neutral-content">
                <div className="max-w-md">
                    <h1 className="mb-5 text-5xl font-bold">Donate Blood, Save Lives</h1>
                    <p className="mb-5">Your donation can make a difference. Join our community of donors and help save lives.</p>
                    <Link to="/register" className="btn btn-primary mr-4">Join as a donor</Link>
                    <Link to="/donation-requests" className="btn btn-secondary">Search Donors</Link>
                </div>
            </div>
        </div>
    );
};

export default Banner;
