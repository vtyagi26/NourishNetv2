import axios from "./axios";


// ---------------------------
// Login User
// ---------------------------

export const loginApi = (data) => {

    return axios.post(

        "/auth/login",

        data

    );

};



// ---------------------------
// Register User
// ---------------------------

export const registerApi = (data) => {

    return axios.post(

        "/auth/register",

        data

    );

};



// ---------------------------
// Get Current Logged User
// ---------------------------

export const getCurrentUser = () => {

    return axios.get(

        "/auth/me"

    );

};