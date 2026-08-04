import api from "./axios";


export const createDonation = async(data)=>{

    const response = await api.post(
        "/donations",
        data
    );

    return response.data;

};



export const getAllDonations = async()=>{

    const response = await api.get(
        "/donations"
    );

    return response.data;

};



export const getAvailableDonations = async()=>{

    const response = await api.get(
        "/donations/available"
    );

    return response.data;

};



export const getMyDonations = async()=>{

    const response = await api.get(
        "/donations/my"
    );

    return response.data;

};



export const updateDonation = async(
    id,
    data
)=>{

    const response = await api.put(
        `/donations/${id}`,
        data
    );


    return response.data;

};
export const getDonation = async (id) => {
    const response = await api.get(`/donations/${id}`);
    return response.data;
};



export const deleteDonation = async(id)=>{

    const response = await api.delete(
        `/donations/${id}`
    );


    return response.data;

};

export const getRestaurantStats = async () => {
    const response = await api.get("/donations/stats/my");
    return response.data;
};