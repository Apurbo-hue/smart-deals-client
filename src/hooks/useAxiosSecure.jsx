import React, { useEffect } from 'react';
import axios from 'axios';
import useAuth from './useAuth';
import { useNavigate } from 'react-router';

const axiosSecure = axios.create({
    baseURL: "http://localhost:3000"
})


const useAxiosSecure = () => {
    const { user, signOutUser } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const requestInterceptors = axiosSecure.interceptors.request.use((config) => {
            console.log(config);
            config.headers.Authorization = `Bearer ${user.accessToken}`
            return config;
        })
        axiosSecure.interceptors.response.use(res => {
            return res;
        }, err => {
            const error = err.status;
            if (error === 401 || error === 403) {
                console.log("log out the user for bad request");
                signOutUser()
                    .then(() => {
                     navigate("/register")
                })
            }
        })
        return () => {
            axiosSecure.interceptors.request.eject(requestInterceptors)
        }
    }, [user,signOutUser,navigate])


    return axiosSecure;
};

export default useAxiosSecure;