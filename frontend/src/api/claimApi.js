import api from "./axios";


export const createClaim = async(data)=>{

    const response = await api.post(
        "/claims",
        data
    );

    return response.data;

};



export const getMyClaims = async()=>{

    const response = await api.get(
        "/claims/my"
    );

    return response.data;

};



export const getClaims = async()=>{

    const response = await api.get(
        "/claims"
    );

    return response.data;

};



export const approveClaim = async(id)=>{

    const response = await api.put(
        `/claims/${id}/approve`
    );

    return response.data;

};



export const rejectClaim = async(id)=>{

    const response = await api.put(
        `/claims/${id}/reject`
    );

    return response.data;

};



export const completeClaim = async(id)=>{

    const response = await api.put(
        `/claims/${id}/complete`
    );

    return response.data;

};

export const getCompletedClaimsHistory = async () => {
    const response = await api.get("/claims/completed-history");
    return response.data;
};