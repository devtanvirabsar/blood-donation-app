import React from 'react';
import { NavLink } from 'react-router';

const Worning = () => {
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content text-center">
                <div className="max-w-md">
                    <h1 className="text-5xl font-bold">You Can't Create Request</h1>
                    <p className="py-6">
                        Your account is blocked. You are not allowed to create a new request at this time.
                    </p>
                   
                    <NavLink to={'/dashboard'} className="btn btn-primary">back to home</NavLink>
                </div>
            </div>
        </div>
    );
};

export default Worning;