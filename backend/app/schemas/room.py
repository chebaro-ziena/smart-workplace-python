from pydantic import BaseModel

class RoomCreate(BaseModel):
    name: str
    available: bool

class RoomResponse(RoomCreate):

    id: int

    class Config:
        from_attributes = True