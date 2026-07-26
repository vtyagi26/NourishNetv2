from typing import Dict

from fastapi import WebSocket



class ConnectionManager:


    def __init__(self):

        self.connections: Dict[int, WebSocket] = {}



    async def connect(
        self,
        delivery_id:int,
        websocket:WebSocket
    ):

        await websocket.accept()

        self.connections[delivery_id] = websocket



    def disconnect(
        self,
        delivery_id:int
    ):

        if delivery_id in self.connections:

            del self.connections[delivery_id]



    async def send_location(
        self,
        delivery_id:int,
        data:dict
    ):

        websocket = self.connections.get(
            delivery_id
        )


        if websocket:

            await websocket.send_json(
                data
            )



manager = ConnectionManager()