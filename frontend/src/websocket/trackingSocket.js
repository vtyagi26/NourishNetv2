export const createTrackingSocket = (
    deliveryId,
    onMessage
)=>{
    const apiBase = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";
    const wsProtocol = apiBase.startsWith("https") ? "wss" : "ws";
    const host = apiBase.replace(/^https?:\/\//, "");
    const wsUrl = `${wsProtocol}://${host}/ws/delivery/${deliveryId}`;

    const socket = new WebSocket(wsUrl);



    socket.onopen = ()=>{

        console.log(
            "Tracking connected"
        );

    };



    socket.onmessage = (event)=>{


        const data = JSON.parse(
            event.data
        );


        onMessage(data);


    };



    socket.onerror = (error)=>{

        console.log(
            "Websocket error",
            error
        );

    };



    socket.onclose = ()=>{

        console.log(
            "Tracking disconnected"
        );

    };



    return socket;

};