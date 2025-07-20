import axios from 'axios';
import React from 'react';

const useAxiosInstence = axios.create({
    baseURL: 'http://localhost:5000',
})

const AxiosInstence = () => {
    return (
       useAxiosInstence
    );
};

export default AxiosInstence;