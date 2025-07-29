import React, { useState, useEffect, use } from 'react';
import { AuthContext } from '../AuthProvider/AuthProvider';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useLoaderData, useParams } from 'react-router';

// this component allows users to update their donation requests
const UpdateRequest = () => {
    const {recipient_name,recipient_district,request_message,full_address,hospital_name,blood_group
} = useLoaderData()
    const {id} = useParams()
    
    const { user } = use(AuthContext)
    const [districts, setDistricts] = useState([]);
    const [upazilas, setUpazilas] = useState([]);
    const [filteredUpazilas, setFilteredUpazilas] = useState([]);
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    const handleDistrictChange = (e) => {
        const districtName = e.target.value;
        setSelectedDistrict(districtName);
        const selectedDistrictObj = districts.find(d => d.name === districtName);
        if (selectedDistrictObj) {
            const filtered = upazilas.filter(upazila => upazila.district_id === selectedDistrictObj.id);
            setFilteredUpazilas(filtered);
        } else {
            setFilteredUpazilas([]);
        }
    };

    useEffect(() => {
        fetch('/districs.json')
            .then(res => res.json())
            .then(data => {
                if (data && data.length > 2 && data[2].data) {
                    setDistricts(data[2].data);
                }
            });

        fetch('/upozelas.json')
            .then(res => res.json())
            .then(data => {
                if (data && data.length > 2 && data[2].data) {
                    setUpazilas(data[2].data);
                }
            });
    }, []);

     const onsubmit = (data) => {
            axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-donation-request/${id}`, data)
                .then(res => {
                    // console.log(res.data);
                    if (res.data.acknowledged) {
                        reset();
                        Swal.fire({
                            title: 'Success!',
                            text: 'Your blood request has been updated.',
                            icon: 'success',
                            confirmButtonText: 'OK'
                        });
                        reset();
                    } else {
                        Swal.fire({
                            title: 'Error!',
                            text: 'Something went wrong. Try again later.',
                            icon: 'error',
                            confirmButtonText: 'OK'
                        });
                    }
                })
            }

            
    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-6">Update your Donation Info!</h1>
            <div className="card bg-base-100 shadow-xl p-6">
                <form onSubmit={handleSubmit(onsubmit)}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-control">
                            <label className="label"><span className="label-text">Requester Name</span></label>
                            <input {...register("name", { required: true })} type="text" value={user.displayName} className="input input-bordered" disabled />
                            {errors.name && <span className="text-red-500">This field is required</span>}
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Requester Email</span></label>
                            <input {...register("email", { required: true })} type="email" value={user.email} className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Recipient Name</span></label>
                            <input {...register("recipient_name", { required: true })} type="text" defaultValue={recipient_name} name="recipient_name" placeholder="Recipient Name" className="input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Recipient District</span></label>
                            <select defaultValue={recipient_district} {...register("recipient_district", { required: true })} name="recipient_district" className="select select-bordered" onChange={handleDistrictChange} value={selectedDistrict} required>
                                <option value={''} disabled>Select District</option>
                                {districts.map(district => (
                                    <option key={district.id} value={district.name}>
                                        {district.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Recipient Upazila</span></label>
                            <select {...register("recipient_upazila", { required: true })} name="recipient_upazila" className="select select-bordered" disabled={!selectedDistrict} required>
                                <option value="" disabled>Select Upazila</option>
                                {filteredUpazilas.map(upazila => (
                                    <option key={upazila.id} value={upazila.name}>
                                        {upazila.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Hospital Name</span></label>
                            <input type="text" {...register("hospital_name", { required: true })} defaultValue={hospital_name} name="hospital_name" placeholder="Hospital Name" className="input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Full Address Line</span></label>
                            <input type="text" {...register("full_address", { required: true })} defaultValue={full_address} name="full_address" placeholder="Full Address Line" className="input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Blood Group</span></label>
                            <select {...register("blood_group", { required: true })} name="blood_group" defaultValue={blood_group} className="select select-bordered" required>
                                <option value="" disabled>Select Blood Group</option>
                                <option>A+</option>
                                <option>A-</option>
                                <option>B+</option>
                                <option>B-</option>
                                <option>AB+</option>
                                <option>AB-</option>
                                <option>O+</option>
                                <option>O-</option>
                            </select>
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Donation Date</span></label>
                            <input type="date" {...register("donation_date", { required: true })} name="donation_date" className="input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Donation Time</span></label>
                            <input type="time" {...register("donation_time", { required: true })} name="donation_time" className="input input-bordered" required />
                        </div>
                        <div className="form-control md:col-span-2">
                            <label className="label"><span className="label-text">Request Message</span></label>
                            <textarea {...register("request_message", { required: true })} defaultValue={request_message} name="request_message" placeholder="Why do you need blood?" className="textarea textarea-bordered" required></textarea>
                        </div>
                    </div>
                    <div className="form-control mt-6">
                        <button type="submit" className="btn btn-primary">Update Request</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateRequest;