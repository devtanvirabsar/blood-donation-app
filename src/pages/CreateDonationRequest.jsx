import React, { useState, useEffect } from 'react';

const CreateDonationRequest = () => {
    const [districts, setDistricts] = useState([]);
    const [upazilas, setUpazilas] = useState([]);
    const [filteredUpazilas, setFilteredUpazilas] = useState([]);
    const [selectedDistrict, setSelectedDistrict] = useState('');

    // Fake user data (replace with actual authenticated user data)
    const currentUser = {
        name: "John Doe",
        email: "john.doe@example.com",
        status: "active" // or "blocked"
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

    const handleDistrictChange = (e) => {
        const districtId = e.target.value;
        setSelectedDistrict(districtId);
        const filtered = upazilas.filter(upazila => upazila.district_id === districtId);
        setFilteredUpazilas(filtered);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (currentUser.status === "blocked") {
            alert("Blocked users cannot create donation requests.");
            return;
        }
        // Handle form submission (e.g., send data to backend)
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        data.requester_name = currentUser.name;
        data.requester_email = currentUser.email;
        data.status = "pending"; // Default status
        console.log("New Donation Request:", data);
        alert("Donation request created successfully!");
        e.target.reset();
        setSelectedDistrict('');
        setFilteredUpazilas([]);
    };

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-6">Create New Donation Request</h1>
            <div className="card bg-base-100 shadow-xl p-6">
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-control">
                            <label className="label"><span className="label-text">Requester Name</span></label>
                            <input type="text" value={currentUser.name} className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Requester Email</span></label>
                            <input type="email" value={currentUser.email} className="input input-bordered" disabled />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Recipient Name</span></label>
                            <input type="text" name="recipient_name" placeholder="Recipient Name" className="input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Recipient District</span></label>
                            <select name="recipient_district" className="select select-bordered" onChange={handleDistrictChange} value={selectedDistrict} required>
                                <option value="" disabled>Select District</option>
                                {districts.map(district => (
                                    <option key={district.id} value={district.id}>
                                        {district.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Recipient Upazila</span></label>
                            <select name="recipient_upazila" className="select select-bordered" disabled={!selectedDistrict} required>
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
                            <input type="text" name="hospital_name" placeholder="Hospital Name" className="input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Full Address Line</span></label>
                            <input type="text" name="full_address" placeholder="Full Address Line" className="input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Blood Group</span></label>
                            <select name="blood_group" className="select select-bordered" required>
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
                            <input type="date" name="donation_date" className="input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Donation Time</span></label>
                            <input type="time" name="donation_time" className="input input-bordered" required />
                        </div>
                        <div className="form-control md:col-span-2">
                            <label className="label"><span className="label-text">Request Message</span></label>
                            <textarea name="request_message" placeholder="Why do you need blood?" className="textarea textarea-bordered" required></textarea>
                        </div>
                    </div>
                    <div className="form-control mt-6">
                        <button type="submit" className="btn btn-primary">Request Blood</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateDonationRequest;
