import React from 'react';

const Donor = ({donor}) => {
   
    return (
        <div  className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-bold">{donor.name}</h2>
            <p>Email: {donor.email}</p>
            <p>Blood Group: {donor.blood_group}</p>
            <p>District: {donor.district}</p>
            <p>Upazila: {donor.upazila}</p>
          </div>
    );
};

export default Donor;