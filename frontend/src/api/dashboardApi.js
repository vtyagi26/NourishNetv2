import api from "./axios";



export const getDashboardMetrics = async()=>{

    const response = await api.get(
        "/dashboard/metrics"
    );


    return response.data;

};



export const getWeeklyChart = async()=>{

    const response = await api.get(
        "/dashboard/weekly"
    );


    return response.data;

};