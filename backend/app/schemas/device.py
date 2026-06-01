from pydantic import BaseModel

class DeviceCreate(BaseModel):
    name: str
    status: str

class DeviceResponse(DeviceCreate):

    id: int

    class Config:
        from_attributes = True