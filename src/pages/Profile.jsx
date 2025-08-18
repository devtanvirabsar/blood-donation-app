
import React, { use,  useRef, useState } from 'react';
import { FaUser, FaEnvelope, FaMapMarkerAlt, FaTint, FaEdit, FaSave, FaPhone, FaHome } from 'react-icons/fa';
import { AuthContext } from '../AuthProvider/AuthProvider';
import axios from 'axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import Loading from '../Components/Loading';

const Profile = () => {
  const { user } = use(AuthContext)
  const [isEditing, setIsEditing] = useState(false);
  const nameRef = useRef(null);
  const districtRef = useRef(null);
  const upazilaRef = useRef(null);
  const bloodGroupRef = useRef(null);
  const phoneRef = useRef(null);
  const addressRef = useRef(null);
  // const [userInfo, setUserIn] = useState({})

 const queryClient = useQueryClient();

const { data: userInfo = {}, isLoading } = useQuery({
  queryKey: ['user', user?.email],
  queryFn: async () => {
    const res = await axios.get(`https://assignment-12-server-six-dusky.vercel.app/user?email=${user?.email}`);
    return res.data;
  },
  enabled: !!user?.email, // only run if email exists
});


  const toggleEdit = async () => {
    setIsEditing(!isEditing);
    if (isEditing) {
      const data = {
        name: nameRef.current.value,
        district: districtRef.current.value,
        upozela: upazilaRef.current.value,
        blood_group: bloodGroupRef.current.value,
        phone: phoneRef.current.value,
        address: addressRef.current.value
      }
      await axios.patch(`https://assignment-12-server-six-dusky.vercel.app/update-user?email=${user?.email}`, data)
       queryClient.invalidateQueries(['user', user?.email]);

    }
  };
  if(isLoading) return <Loading></Loading>

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="relative">
          <div className="h-48 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1549989476-69a92fa57c36?q=80&w=2070&auto=format&fit=crop')" }}></div>
          <img src={userInfo.image} alt="User Avatar" className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-[25%] h-32 rounded-full border-8 border-white shadow-lg" />
        </div>
        <div className="pt-20 p-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800">{userInfo.name}</h2>
          <p className="text-gray-500">{userInfo.email}</p>
        </div>
        <div className="p-6">
          <div className="flex justify-end mb-4">
            <button type='submit' onClick={toggleEdit} className={`btn ${isEditing ? 'btn-secondary' : 'btn-primary'} gap-2`}>
              {isEditing ? <FaSave /> : <FaEdit />}
              {isEditing ? 'Save' : 'Edit Profile'}
            </button>
          </div>
          <form className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text flex items-center gap-2"><FaUser />Name</span>
              </label>
              <input type="text" ref={nameRef} name="name" defaultValue={userInfo.name} className="input input-bordered w-full" disabled={!isEditing} />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text flex items-center gap-2"><FaEnvelope />Email</span>
              </label>
              <input type="email" name="email" defaultValue={userInfo.email} className="input input-bordered w-full" disabled />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text flex items-center gap-2"><FaPhone />Phone</span>
              </label>
              <input type="text" ref={phoneRef} name="phone" defaultValue={userInfo.phone} className="input input-bordered w-full" disabled={!isEditing} />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text flex items-center gap-2"><FaHome />Address</span>
              </label>
              <input type="text" ref={addressRef} name="address" defaultValue={userInfo.address} className="input input-bordered w-full" disabled={!isEditing} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2"><FaMapMarkerAlt />District</span>
                </label>
                <input type="text" ref={districtRef} name="district" defaultValue={userInfo.district} className="input input-bordered w-full" disabled={!isEditing} />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2"><FaMapMarkerAlt />Upazila</span>
                </label>
                <input type="text" ref={upazilaRef} name="upazila" defaultValue={userInfo.upazila} className="input input-bordered w-full" disabled={!isEditing} />
              </div>
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text flex items-center gap-2"><FaTint className='text-red-500' />Blood Group</span>
              </label>
              <input type="text" name="blood-group" ref={bloodGroupRef} defaultValue={userInfo.blood_group} className="input input-bordered w-full" disabled={!isEditing} />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
