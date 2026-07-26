from fastapi import APIRouter, WebSocket

from app.websocket.connection_manager import manager

from app.database.database import SessionLocal

from app.services.delivery_service import update_location



router = APIRouter()



@router.websocket(
    "/ws/delivery/{delivery_id}"
)
async def tracking(

    websocket: WebSocket,

    delivery_id:int

):


    await manager.connect(
        delivery_id,
        websocket
    )


    db = SessionLocal()


    try:

        while True:


            data = await websocket.receive_json()



            lat = data.get(
                "current_lat"
            )


            lng = data.get(
                "current_lng"
            )


            status = data.get(
                "status"
            )



            if lat is not None and lng is not None:

                update_location(

                    db,

                    delivery_id,

                    lat,

                    lng,

                    status

                )



            await manager.send_location(

                delivery_id,

                data

            )



    finally:

        db.close()

        manager.disconnect(
            delivery_id
        )