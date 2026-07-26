import api from "./axios";


export const getUsers = async()=>{

    const response = await api.get(
        "/users"
    );

    return response.data;

};



export const getUsersByRole = async(role)=>{

    const response = await api.get(
        `/users/role/${role}`
    );


    return response.data;

};