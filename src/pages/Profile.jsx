import React, { use, useState, useEffect } from 'react';
import { AuthContext } from '../AuthProvider/AuthProvider';
import axios from 'axios';
import { useForm } from 'react-hook-form';

const Profile = () => {
    const { user } = use(AuthContext);
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const [Currentuser, setUser] = useState({});
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (user?.email) {
            axios.get(`http://localhost:5000/user?email=${user.email}`)
                .then((res) => {
                    setUser(res.data);
                    reset(res.data);
                });
        }
    }, [user, reset]);

    const handleEditToggle = () => {
        setIsEditing(!isEditing);
    };

    const onsubmit = (data) => {
        console.log(data);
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
                        <button type='submit' form="profile-form"  className="btn btn-success">Save</button>
                    )}
                </div>
                <div className="flex flex-col items-center mb-6">
                    <div className="avatar">
                        <div className="w-24 rounded-full">
                            <img src={Currentuser.image} alt="User Avatar" />
                        </div>
                    </div>
                    <h2 className="text-xl font-semibold mt-4">{Currentuser?.name}</h2>
                    <p className="text-gray-500">{Currentuser?.email}</p>
                </div>
                <form id="profile-form" onSubmit={handleSubmit(onsubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-control">
                            <label className="label"><span className="label-text">Name</span></label>
                            <input {...register("name", { required: true })} type="text" className="input input-bordered" disabled={!isEditing} />
                            {errors.name && <span className="text-red-500">This field is required</span>}
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Email</span></label>
                            <input {...register("email", { required: true })} type="email" className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">District</span></label>
                            <input {...register("district", { required: true })} type="text" className="input input-bordered" disabled={!isEditing} />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Upazila</span></label>
                            <input {...register("upazila", { required: true })} type="text" className="input input-bordered" disabled={!isEditing} />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Blood Group</span></label>
                            <input {...register("bloodGroup", { required: true })} type="text" className="input input-bordered" disabled={!isEditing} />
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Profile;