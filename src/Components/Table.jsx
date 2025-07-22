import React from 'react';
import { NavLink } from 'react-router';
import { Link } from 'react-router';

const Table = ({ request }) => {
    const {recipient_name,recipient_district,recipient_upazila,blood_group,donation_date,donation_time,_id} = request
    // const navigate = useNavigate();

    const handleEdit = () => {
        console.log(`Editing request with ID: ${_id}`);

    }
    return (
        <tr key={request._id}>
            <td>{recipient_name}</td>
            <td>{recipient_district}, {recipient_upazila}</td>
            <td>{donation_date}</td>
            <td>{donation_time}</td>
            <td>{blood_group}</td>
            <td>Pending</td>
            <td>
                {request.status === 'inprogress' && request.donor_name ? (
                    `Name: ${request.donor_name}, Email: ${request.donor_email}`
                ) : (
                    'N/A'
                )}
            </td>
            <td>
                <div className="flex gap-2">
                    <button onClick={handleEdit} className="btn btn-sm btn-info"><NavLink to={`update-donation-request/${_id}`}>Edit</NavLink></button>
                    <button className="btn btn-sm btn-error">Delete</button>
                    <Link to={`/dashboard/request-details/${_id}`} className="btn btn-sm btn-primary">View</Link>
                </div>
            </td>
        </tr>



    );
};

export default Table;