import React from 'react';
import { NavLink } from 'react-router';
import { Link } from 'react-router';
import { AuthContext } from '../AuthProvider/AuthProvider';
// handleDelete
const Table = ({ request, role,handleProcess }) => {



    const {
        recipient_name,
        recipient_district,
        recipient_upazila,
        blood_group,
        donation_date,
        donation_time,
        _id,
        status,

    } = request

   

    return (
        <tr key={request._id}>
            <td>{recipient_name}</td>
            <td>{recipient_district}, {recipient_upazila}</td>
            <td>{donation_date}</td>
            <td>{donation_time}</td>
            <td>{blood_group}</td>
            <td>{status}</td>
            <td>
                {request.status === 'inprogress' && request.donor_name ? (
                    `Name: ${request.donor_name}, Email: ${request.donor_email}`
                ) : (
                    'N/A'
                )}
            </td>
            <td>
                <div className="flex gap-2">
                    {/* {
                        role === 'volunteer' ?
                            <Link to={`/dashboard/request-details/${_id}`} className="btn btn-sm btn-primary">View</Link> :
                            <button onClick={() => { handleDelete(_id) }} className="btn btn-sm btn-error">Delete</button>
                    } */}
                    {/* <button  className="btn btn-sm btn-info"><NavLink to={`/dashboard/update-donation-request/:${_id}`}>Edit</NavLink></button> */}

                    {
                        role === 'volunteer' ? <div className="dropdown dropdown-bottom dropdown-end">
                            <div tabIndex={0} role="button" className="btn m-1">Action</div>
                            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                                <li><button onClick={()=>{handleProcess(_id)}} className='btn btn-active btn-accent'>In process</button></li>
                                <li><button className='btn btn-active btn-error'>Cancel</button></li>
                            </ul>
                        </div> :
                         role === 'admin' ? <div className="dropdown dropdown-bottom dropdown-end">
                            <div tabIndex={0} role="button" className="btn m-1">Click ⬇️</div>
                            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                                <li><a>admin</a></li>
                                <li><a>Item 2</a></li>
                            </ul>
                        </div> : 
                        role === 'donor' ?  <div className="dropdown dropdown-bottom dropdown-end">
                            <div tabIndex={0} role="button" className="btn m-1">Click ⬇️</div>
                            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                                <li><a>donor</a></li>
                                <li><a>Item 2</a></li>
                            </ul>
                        </div>: ''

                    }
                </div>
            </td>
        </tr>



    );
};

export default Table;