import React, { useState  } from 'react';

const Profile = () => {
    const [user, setUser] = useState({
        name: 'John Doe',
        email: 'john.doe@example.com',
        avatar: 'https://daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg',
        district: 'Comilla',
        upazila: 'Debidwar',
        bloodGroup: 'A+'
    });
    const [isEditing, setIsEditing] = useState(false);

    const handleEditToggle = () => {
        setIsEditing(!isEditing);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser(prevUser => ({
            ...prevUser,
            [name]: value
        }));
    };

    const handleSave = () => {
        // Here you would typically send the updated user data to your backend
        console.log("Saving user data:", user);
        setIsEditing(false);
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">User Profile</h1>
            <div className="card bg-base-100 shadow-xl p-6">
                <div className="flex justify-end mb-4">
                    {!isEditing ? (
                        <button className="btn btn-primary" onClick={handleEditToggle}>Edit</button>
                    ) : (
                        <button className="btn btn-success" onClick={handleSave}>Save</button>
                    )}
                </div>
                <div className="flex flex-col items-center mb-6">
                    <div className="avatar">
                        <div className="w-24 rounded-full">
                            <img src={user.avatar} alt="User Avatar" />
                        </div>
                    </div>
                    <h2 className="text-xl font-semibold mt-4">{user.name}</h2>
                    <p className="text-gray-500">{user.email}</p>
                </div>
                <form>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-control">
                            <label className="label"><span className="label-text">Name</span></label>
                            <input type="text" name="name" value={user.name} onChange={handleChange} className="input input-bordered" disabled={!isEditing} />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Email</span></label>
                            <input type="email" name="email" value={user.email} className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">District</span></label>
                            <input type="text" name="district" value={user.district} onChange={handleChange} className="input input-bordered" disabled={!isEditing} />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Upazila</span></label>
                            <input type="text" name="upazila" value={user.upazila} onChange={handleChange} className="input input-bordered" disabled={!isEditing} />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Blood Group</span></label>
                            <input type="text" name="bloodGroup" value={user.bloodGroup} onChange={handleChange} className="input input-bordered" disabled={!isEditing} />
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Profile;
