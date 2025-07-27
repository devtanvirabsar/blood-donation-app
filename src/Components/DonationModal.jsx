import React, { use } from 'react';
import { FaTimes } from 'react-icons/fa';
import { AuthContext } from '../AuthProvider/AuthProvider';


const DonationModal = ({ onClose,request }) => {
    const { user } = use(AuthContext)

    const handelBloodRequest = (e) => {
        e.preventDefault();
        const form = e.target

        const reqObj = {
            donorName: form.name.value,
            email: form.email.value,
            request_id: request._id,
            status: request.status
        }
        console.log(reqObj);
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