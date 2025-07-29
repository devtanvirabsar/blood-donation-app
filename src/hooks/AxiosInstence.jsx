import axios from 'axios';
import React from 'react';

const useAxiosInstence = axios.create({
    baseURL: 'https://assignment-12-server-six-dusky.vercel.app',
})

const AxiosInstence = () => {
    return (
       useAxiosInstence
    );
};

export default AxiosInstence;