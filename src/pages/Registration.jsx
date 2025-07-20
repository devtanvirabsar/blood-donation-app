import axios from 'axios';
import React, { use, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../AuthProvider/AuthProvider';
import { NavLink, useNavigate } from 'react-router';

const Registration = () => {

    const { createUser, updateUser } = use(AuthContext)
    const [districts, setDistricts] = useState([]);
    const [upazilas, setUpazilas] = useState([]);
    const [filteredUpazilas, setFilteredUpazilas] = useState([]);
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [image, setImage] = useState(null);

    const { register, setValue, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate()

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
    }, []);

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

    const handelImg = async (e) => {
        const file = e.target.files[0];
        const formdata = new FormData();
        formdata.append('image', file);
        const url = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_upload_Img_key}`
        await axios.post(url, formdata)
            .then(res => {

                setImage(res.data.data.url);
                setValue("image", res.data.data.url);
                setValue("role", 'user');
                if (res.data.success) {
                    console.log('Image uploaded successfully:', res.data.data.url, image);
                } else {
                    console.error('Image upload failed:', res.data.message);
                }
            })
            .catch(err => {
                console.error('Error uploading image:', err);
            });
    }
    const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

    const onsubmit = (data) => {
        
        createUser(data.email, data.password)
            .then(() => {

                updateUser({
                    displayName: data.name,
                    photoURL: data.image
                })

                axios.post('http://localhost:5000/user', data)
                    .then(res => {
                       
                        if (res.data.acknowledged) {
                            navigate('/')
                        } 
                    })
            })
        
        
    };

    return (
        <div className="hero min-h-screen bg-base-200">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Register now!</h1>
                    <p className="py-6"></p>
                </div>
                <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
                    <form onSubmit={handleSubmit(onsubmit)} className="card-body">
                        <label className="label">
                            <span className="label-text">Name</span>
                        </label>
                        <input type="text" {...register("name", { required: true })} placeholder="name" className="input input-bordered" required />
                        {errors.name && <span className="text-red-500">This field is required</span>}
                        <label className="label">
                            <span className="label-text">Profile Picture</span>
                        </label>
                        <input type="file"
                            onChange={handelImg}
                            placeholder="Drop Profile Picture" className="input input-bordered" required />

                        <label className="label">
                            <span className="label-text">Email</span>
                        </label>
                        <input {...register("email", { required: true })} type="email" placeholder="email" className="input input-bordered" required />
                        {/* ... other form fields ... */}
                        {/* <div className="form-control">
                            <label className="label">
                                <span className="label-text">District</span>
                            </label>
                            <select
                                {...register("district", { required: true })}
                                className="select select-bordered" onChange={handleDistrictChange} value={selectedDistrict}>
                                <option disabled value="">Select District</option>
                                {districts.map(district => (
                                    <option key={district.id} value={district.id}>
                                        {district.name}
                                    </option>
                                ))}
                            </select>
                        </div> */}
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
                        {/* ... other form fields ... */}

                        <div className="form-control">
                            <label className="label" htmlFor="bloodGroup">
                                <span className="label-text">Blood Group</span>
                            </label>
                            <select
                                id="bloodGroup"
                                name="bloodGroup"
                                {...register("bloodGroup", { required: true })}
                                className="select select-bordered"
                                required
                            >
                                <option value="">Select Blood Group</option>
                                {bloodGroups.map((group, index) => (
                                    <option key={index} value={group}>
                                        {group}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <label className="label">
                            <span className="label-text">Password</span>
                        </label>
                        <input type="password" {...register("password", { required: true })} placeholder="Password" className="input input-bordered" required />
                        {errors.name && <span className="text-red-500">This field is required</span>}
                                <p className='text-center mb-4'>Already have an account? <NavLink to='/login' className='text-primary'>Login</NavLink></p>
                        <div className="form-control mt-6">
                            <button className="btn btn-primary">Register</button>
                        </div>
                    </form>
                    
                </div>
            </div>
        </div>
    );
};

export default Registration;
