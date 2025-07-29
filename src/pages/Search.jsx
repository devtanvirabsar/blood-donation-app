import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Donor from '../Components/Donor';

const Search = () => {
  const [donors, setDonors] = useState([]);
  const [bloodGroup, setBloodGroup] = useState('');
  const [districts, setDistricts] = useState([]);
  const [upazilas, setUpazilas] = useState([]);
  const [filteredUpazilas, setFilteredUpazilas] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [upazila, setUpazila] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    axios.get(`https://assignment-12-server-six-dusky.vercel.app/users/search?blood_group=${encodeURIComponent(bloodGroup)}&district=${selectedDistrict}&upazila=${upazila}`
      )
      .then((res) => {

        setDonors(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  useEffect(() => {
    // Fetch districts
    fetch('/districs.json')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 2 && data[2].data) {
          setDistricts(data[2].data);
        }
      });

    // Fetch upazilas
    fetch('/upozelas.json')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 2 && data[2].data) {
          setUpazilas(data[2].data);
        }
      });
  }, []);

  const handleDistrictChange = (e) => {
    const districtName = e.target.value;
    setSelectedDistrict(districtName);
    setUpazila(''); // Reset upazila when district changes
    const selectedDistrictObj = districts.find((d) => d.name === districtName);
    if (selectedDistrictObj) {
      const filtered = upazilas.filter(
        (upz) => upz.district_id === selectedDistrictObj.id
      );
      setFilteredUpazilas(filtered);
    } else {
      setFilteredUpazilas([]);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center my-8">Search Donors</h1>
      <form onSubmit={handleSearch} className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Blood Group</label>
            <select
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">District</label>
            <select
              value={selectedDistrict}
              onChange={handleDistrictChange}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Select District</option>
              {districts.map((district) => (
                <option key={district.id} value={district.name}>
                  {district.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Upazila</label>
            <select
              value={upazila}
              onChange={(e) => setUpazila(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              disabled={!selectedDistrict}
            >
              <option value="">Select Upazila</option>
              {filteredUpazilas.map((upz) => (
                <option key={upz.id} value={upz.name}>
                  {upz.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="text-center mt-4">
          <button
            type="submit"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Search
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        { donors ? donors.map((donor) => <Donor key={donor._id} donor={donor}></Donor>): <p>Not found</p>}
      </div>
    </div>
  );
};

export default Search;