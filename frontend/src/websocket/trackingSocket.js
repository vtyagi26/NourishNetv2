export const createTrackingSocket = (
    deliveryId,
    onMessage
)=>{


    const socket = new WebSocket(

        `ws://127.0.0.1:8000/ws/delivery/${deliveryId}`

    );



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