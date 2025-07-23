import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../AuthProvider/AuthProvider';
import axios from 'axios';
import Swal from 'sweetalert2';


const Profile = () => {
    const { user } = use(AuthContext);
    const [districs, setDistrics] = useState([]);
    const [upazilas, setUpazilas] = useState([]);
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [filteredUpazilas, setFilteredUpazilas] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [bloodGroup, setBloodGroup] = useState('');
    const handleEditToggle = () => {
        setIsEditing(!isEditing);
    };

    useEffect(() => {


        axios.get(`/districs.json`)
            .then(res => {
                setDistrics(res.data[2].data);
            })

        axios.get('/upozelas.json')
            .then(res => {
                const upazilas = res.data[2].data;

                setUpazilas(upazilas);
            })

        axios.get(`http://localhost:5000/user?email=${user.email}`)
            .then(res => {
                setCurrentUser(res.data);
                setBloodGroup(res.data.bloodGroup);
            })

    }, [user])

    //   upz.district_id

    const handleDistrictChange = (e) => {
        const selected = e.target.value;
        setSelectedDistrict(selected);

        const destrictObj = districs.find(distric => distric.name === selected);
        if (destrictObj) {
            const relatedUpozelas = upazilas.filter(upz => upz.district_id === destrictObj.id);
            setFilteredUpazilas(relatedUpozelas);

        } else {
            setFilteredUpazilas([]);
        }
    }
    const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

    const handleUpdate = (e) => {
        e.preventDefault();
        const form = e.target;
        const data = new FormData(form);
        const formObject = Object.fromEntries(data.entries());
        console.log(formObject);
        // 
        


    }

    const notify = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "to update this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                setIsEditing(!isEditing);
                // setIsEditing(!isEditing);
                Swal.fire({
                    title: "updated!",
                    text: "Your file has been deleted.",
                    icon: "success"
                });
            }
        });
    }

    return (
        // <>
        //     <select
        //         onChange={handleDistrictChange}
        //         defaultValue="Pick a text editor" className="select select-primary">
        //         <option disabled={true}>Pick a text editor</option>
        //         {districs.map(distric => <option key={distric.id} value={distric.name}>{distric.name}</option>)}
        //     </select>

        //     <select defaultValue="Pick a text editor" className="select select-primary" disabled={!selectedDistrict}>
        //         <option disabled={true}>Pick a text editor</option>
        //         {
        //             filteredUpazilas.map(upz => <option key={upz.id} value={upz.name}>{upz.name}</option>)
        //         }
        //     </select>
        // </>
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">User Profile</h1>
            <div className="card bg-base-100 shadow-xl p-6">
                <div className="flex justify-end mb-4">
                    {!isEditing ? (
                        <button  className="btn btn-primary" onClick={handleEditToggle}>Edit</button>
                    ) : (
                        <button type='submit' form="profile-form" onClick={notify} className="btn btn-success">Save</button>
                    )}
                </div>
                <div className="flex flex-col items-center mb-6">
                    <div className="avatar">
                        <div className="w-24 rounded-full">
                            <img src={currentUser?.image} alt="User Avatar" />
                        </div>
                    </div>
                    <h2 className="text-xl font-semibold mt-4">{currentUser?.name}</h2>
                    <p className="text-gray-500">{currentUser?.email}</p>
                </div>
                <form onSubmit={()=>{
                    handleUpdate
                }} id="profile-form" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-control">
                            <label className="label"><span className="label-text">Name</span></label>
                            <input defaultValue={currentUser?.name} name='name' type="text" className="input input-bordered" disabled={!isEditing} />

                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Email</span></label>
                            <input defaultValue={currentUser?.email} name='email' type="email" className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Blood Group</span></label>
                            <select
                                name='bloodGroup'
                                className="select select-bordered"
                                defaultValue={bloodGroup}
                                disabled={!isEditing}
                            >
                                <option disabled value="">{bloodGroup}</option>
                                {
                                    bloodGroups.map(group => <option key={group} value={group}>{group}</option>)
                                }
                            </select>

                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">District</span>
                            </label>
                            <select
                                name='district'
                                disabled={!isEditing}
                                className="select select-bordered"
                                onChange={handleDistrictChange}
                                defaultValue={currentUser?.district}

                            >
                                <option disabled value="">select</option>
                                {districs.map(district => (
                                    <option key={district.id} value={district.name}>
                                        {district.name}
                                    </option>
                                ))}
                            </select>

                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Upazila</span>
                            </label>
                            <select
                                className="select select-bordered"
                                defaultValue={currentUser?.upazila}
                                name='upazila'
                                // disabled={!selectedDistrict}
                                disabled={!isEditing}
                            >
                                <option disabled defaultValue={currentUser?.upazila}>{currentUser?.upazila}</option>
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