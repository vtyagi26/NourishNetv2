import api from "./axios";



export const assignVolunteer = async(id, data)=>{
    const response = await api.put(
        `/deliveries/${id}/assign`,
        data // Passes the volunteer_id to the backend
    );
    return response.data;
};

export const createDelivery = async(data)=>{
    const response = await api.post("/deliveries", data);
    return response.data;
};

// Add these to your deliveryApi.js file
export const acceptDelivery = async (id) => {
    const response = await api.put(`/deliveries/${id}/accept`);
    return response.data;
};

export const rejectDelivery = async (id) => {
    const response = await api.put(`/deliveries/${id}/reject`);
    return response.data;
};



export const getDelivery = async(id)=>{

    const response = await api.get(
        `/deliveries/${id}`
    );

    return response.data;

};



export const getMyDeliveries = async()=>{

    const response = await api.get(
        "/deliveries/my"
    );

    return response.data;

};



export const updateLocation = async(
    id,
    data
)=>{

    const response = await api.put(
        `/deliveries/${id}/location`,
        data
    );

    return response.data;

};



export const completeDelivery = async(id)=>{

    const response = await api.put(
        `/deliveries/${id}/complete`
    );

    return response.data;

};

export const getCompletedDeliveries15Days = async () => {
    const response = await api.get("/deliveries/completed-15-days");
    return response.data;
};