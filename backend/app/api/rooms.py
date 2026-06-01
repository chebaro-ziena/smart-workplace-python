from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.db.dependencies import get_db

from app.models.room import Room

from app.schemas.room import (
    RoomCreate,
    RoomResponse
)

router = APIRouter(
    prefix="/rooms",
    tags=["Rooms"]
)

@router.post("/", response_model=RoomResponse)
async def create_room(
    room: RoomCreate,
    db: Session = Depends(get_db)
):

    db_room = Room(**room.dict())

    db.add(db_room)

    db.commit()

    db.refresh(db_room)

    return db_room

@router.get("/", response_model=list[RoomResponse])
async def get_rooms(
    db: Session = Depends(get_db)
):

    return db.query(Room).all()