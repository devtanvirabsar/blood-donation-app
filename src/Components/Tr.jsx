import React from 'react';

const Tr = ({user,handleMakeAdmin,handleBlockUnblock,handleMakeVolunteer}) => {
    return (
        <tr>
                                    <td>
                                        <div className="avatar">
                                            <div className="w-10 h-10 rounded-full">
                                                <img src={user.avatar} alt="User Avatar" />
                                            </div>
                                        </div>
                                    </td>
                                    <td>{user.email}</td>
                                    <td>{user.name}</td>
                                    <td>{user.role}</td>
                                    <td>{user.status}</td>
                                    <td>
                                        <div className="dropdown dropdown-end">
                                            <div tabIndex={0} role="button" className="btn btn-sm">Actions</div>
                                            <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
                                                <li>
                                                    <button
                                                        onClick={() => handleBlockUnblock(user._id, user.status)}
                                                        className="btn btn-sm btn-warning"
                                                    >
                                                        {user.status === 'active' ? 'Block' : 'Unblock'}
                                                    </button>
                                                </li>
                                                {user.role === 'donor' && (
                                                    <li>
                                                        <button
                                                            onClick={() => handleMakeVolunteer(user._id)}
                                                            className="btn btn-sm btn-info"
                                                        >
                                                            Make Volunteer
                                                        </button>
                                                    </li>
                                                )}
                                                {(user.role === 'donor' || user.role === 'volunteer') && (
                                                    <li>
                                                        <button
                                                            onClick={() => handleMakeAdmin(user.id)}
                                                            className="btn btn-sm btn-success"
                                                        >
                                                            Make Admin
                                                        </button>
                                                    </li>
                                                )}
                                            </ul>
                                        </div>
                                    </td>
                                </tr>
    );
};

export default Tr;