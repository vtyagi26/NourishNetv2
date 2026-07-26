import api from "./axios";



export const predictWaste = async(data)=>{

    const response = await api.post(

        "/api/v1/predict-waste",

        data

    );


    return response.data;

};