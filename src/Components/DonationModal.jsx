import React, { use } from 'react';
import { FaTimes } from 'react-icons/fa';
import { AuthContext } from '../AuthProvider/AuthProvider';
import Swal from 'sweetalert2';
import axios from 'axios';


const DonationModal = ({ onClose, request }) => {
    const { user } = use(AuthContext)

    const handelBloodRequest = (e) => {
        e.preventDefault();
        const form = e.target

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                axios.patch(`https://assignment-12-server-six-dusky.vercel.app/donation-requestUppdate?id=${request._id}`, reqObj)
                    .then(res => {
                        onClose()
                        if (res.data.acknowledged) {
                            Swal.fire({
                                title: "Inprocess",
                                text: "Your request has been Inprocess.",
                                icon: "success"
                            });
                        }

                    })
            }
        });


        const reqObj = {
            donorName: form.name.value,
            donorEmail: form.email.value,
            request_id: request._id,
            status: 'Inprocess',
            blood_group: request.blood_group,
            donation_date: request.donation_date,
            donation_time: request.donation_time,
            email: request.email,
            full_address: request.full_address,
            hospital_name: request.hospital_name,
            name: request.name,
            recipient_district: request.recipient_district,
            recipient_name: request.recipient_name,
            recipient_upazila: request.recipient_upazila,
            request_message: request.request_message,
        }
        // console.log(reqObj);
    }
    return (
        <div className="fixed inset-0  backdrop-blur-sm  bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full mx-4" >
                <div className="relative p-6">
                    <button onClick={onClose} className="absolute top-4 right-4 cursor-pointer text-gray-500 hover:text-gray-800">
                        <FaTimes size={24} />
                    </button>
                    <div className="text-center mb-6">
                        <h2 className="text-3xl font-bold text-gray-800">Donation Confarmation</h2>
                        <p className="text-gray-500">Details for the pending request</p>
                    </div>
                    <form onSubmit={handelBloodRequest}>
                        <input type="text" name='name' className='input mb-3' value={`${user?.displayName}`} disabled />
                        <input type="text" name='email' className='input' value={`${user?.email}`} disabled />
                        <div className="mt-8 text-center">
                            <button className="btn btn-primary btn-lg w-full md:w-auto">
                                Donate Now
                            </button>

                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default DonationModal;