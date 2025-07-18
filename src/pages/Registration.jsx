import React, { useEffect, useState } from 'react';

const Registration = () => {
    const [districts, setDistricts] = useState([]);
    const [upazilas, setUpazilas] = useState([]);
    const [filteredUpazilas, setFilteredUpazilas] = useState([]);
    const [selectedDistrict, setSelectedDistrict] = useState('');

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
        const districtId = e.target.value;
        setSelectedDistrict(districtId);
        const filtered = upazilas.filter(upazila => upazila.district_id === districtId);
        setFilteredUpazilas(filtered);
    };

    return (
        <div className="hero min-h-screen bg-base-200">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Register now!</h1>
                    <p className="py-6"></p>
                </div>
                <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
                    <form className="card-body">
                         <label className="label">
                                <span className="label-text">Name</span>
                            </label>
                            <input type="email" placeholder="name" className="input input-bordered" required />

                             <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input type="email" placeholder="email" className="input input-bordered" required />

                             <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input type="email" placeholder="email" className="input input-bordered" required />
                        {/* ... other form fields ... */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">District</span>
                            </label>
                            <select className="select select-bordered" onChange={handleDistrictChange} value={selectedDistrict}>
                                <option disabled value="">Select District</option>
                                {districts.map(district => (
                                    <option key={district.id} value={district.id}>
                                        {district.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Upazila</span>
                            </label>
                            <select className="select select-bordered" disabled={!selectedDistrict}>
                                <option disabled selected>Select Upazila</option>
                                {filteredUpazilas.map(upazila => (
                                    <option key={upazila.id} value={upazila.name}>
                                        {upazila.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        {/* ... other form fields ... */}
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
