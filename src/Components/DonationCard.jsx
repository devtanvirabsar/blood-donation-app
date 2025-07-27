import React from 'react';
import { NavLink } from 'react-router'; // Adjust the path as needed
import DonationModal from './DonationModal';

const DonationCard = ({ request }) => {

  
  const { recipient_name, recipient_district, blood_group, donation_date, donation_time, _id } = request
  return (
    
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">{recipient_name}</h2>
        <p><strong>Location:</strong> {recipient_district}</p>
        <p><strong>Blood Group:</strong> <span className="font-bold text-red-500">{blood_group}</span></p>
        <p><strong>Date:</strong> {donation_date}</p>
        <p><strong>Time:</strong> {donation_time}</p>
        <div className="card-actions justify-end">
           
          <NavLink className="btn btn-primary" to={`/donation-requests/Detailes/${_id}`}>View Details</NavLink>
        </div>
      </div>
    </div>
    
  );
};

export default DonationCard;