import React, { use, useState, useEffect } from 'react';
import { AuthContext } from '../AuthProvider/AuthProvider';
import axios from 'axios';
import { useForm } from 'react-hook-form';

const Profile = () => {
    const { user } = use(AuthContext);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [currentUser, setUser] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [filteredUpazilas, setFilteredUpazilas] = useState([]);
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [districts, setDistricts] = useState([]);
    const [upazilas, setUpazilas] = useState([]);

    


    useEffect(() => {
            // Fetch districts
            fetch('/districs.json')
                .then(res => res.json())
                .then(data => {
                    if (data && data.length > 2 && data[2].data) {
                        setDistricts(data[2].data);
                    }
                });
    
            // Fetch upazilas
            fetch('/upozelas.json')
                .then(res => res.json())
                .then(data => {
                    if (data && data.length > 2 && data[2].data) {
                        setUpazilas(data[2].data);
                    }
                });

                axios.get(`http://localhost:5000/user?email=${user.email}`)
            .then(res => {
                if(res.data) {
                    console.log(res.data);
                    setUser(res.data)
                    
                }
            })
        }, [user?.email]);

        console.log(currentUser);
               
    // useEffect(() => {
    //     if (!user?.email) return;

    //     const userRequest = axios.get(`http://localhost:5000/user?email=${user.email}`);
    //     const districtsRequest = axios.get('/districs.json');
    //     const upazilasRequest = axios.get('/upozelas.json');

    //     Promise.all([userRequest, districtsRequest, upazilasRequest])
    //         .then(([userRes, districtsRes, upazilasRes]) => {
    //             setUser(userRes.data);
    //             setLocationData({ districts: districtsRes.data, upazilas: upazilasRes.data });
    //             reset(userRes.data);
    //         })
    //         .catch(error => {
    //             console.error("Error fetching data:", error);
    //         });

    // }, [user, reset]);

    // useEffect(() => {
    //     if (watchedDistrict && locationData.districts.length > 0) {
    //         const districtObject = locationData.districts.find(d => d.name === watchedDistrict);
    //         if (districtObject) {
    //             const relatedUpazilas = locationData.upazilas.filter(u => u.district_id === districtObject.id);
    //             setFilteredUpazilas(relatedUpazilas);

    //             const currentUpazilaValue = watch('upazila');
    //             if (!relatedUpazilas.some(u => u.name === currentUpazilaValue)) {
    //                 setValue('upazila', '');
    //             }
    //         } else {
    //             setFilteredUpazilas([]);
    //             setValue('upazila', '');
    //         }
    //     } else {
    //         setFilteredUpazilas([]);
    //     }
    // }, [watchedDistrict, locationData, setValue, watch]);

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

    const handleEditToggle = () => {
        setIsEditing(!isEditing);
    };

    const onsubmit = (data) => {
        console.log(data);
        setIsEditing(false);

        // here i will write the code to update the user profile
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">User Profile</h1>
            <div className="card bg-base-100 shadow-xl p-6">
                <div className="flex justify-end mb-4">
                    {!isEditing ? (
                        <button className="btn btn-primary" onClick={handleEditToggle}>Edit</button>
                    ) : (
                        <button type='submit' form="profile-form" className="btn btn-success">Save</button>
                    )}
                </div>
                <div className="flex flex-col items-center mb-6">
                    <div className="avatar">
                        <div className="w-24 rounded-full">
                            <img src={currentUser.image} alt="User Avatar" />
                        </div>
                    </div>
                    <h2 className="text-xl font-semibold mt-4">{currentUser?.name}</h2>
                    <p className="text-gray-500">{currentUser?.email}</p>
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
                            <label className="label"><span className="label-text">Blood Group</span></label>
                            <select {...register("bloodGroup", { required: true })} className="select select-bordered" disabled={!isEditing}>
                                <option disabled value="">Select Blood Group</option>
                                <option value="A+">A+</option>
                                <option value="A-">A-</option>
                                <option value="B+">B+</option>
                                <option value="B-">B-</option>
                                <option value="AB+">AB+</option>
                                <option value="AB-">AB-</option>
                                <option value="O+">O+</option>
                                <option value="O-">O-</option>
                            </select>
                            {errors.bloodGroup && <span className="text-red-500">This field is required</span>}
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">District</span>
                            </label>
                            <select
                                className="select select-bordered"
                                {...register("district", { required: true })}
                                onChange={e => {
                                    handleDistrictChange(e);
                                    // Also update RHF value if needed
                                }}
                                value={selectedDistrict}
                            >
                                <option disabled value="">Select District</option>
                                {districts.map(district => (
                                    <option key={district.id} value={district.name}>
                                        {district.name}
                                    </option>
                                ))}
                            </select>
                            {errors.district && <span className="text-red-500">This field is required</span>}
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Upazila</span>
                            </label>
                            <select
                                {...register("upazila", { required: true })}
                                className="select select-bordered" disabled={!selectedDistrict}>
                                <option disabled selected>Select Upazila</option>
                                {filteredUpazilas.map(upazila => (
                                    <option key={upazila.id} value={upazila.name}>
                                        {upazila.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Profile;