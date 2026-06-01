from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.db.dependencies import get_db

from app.models.device import Device

from app.schemas.device import (
    DeviceCreate,
    DeviceResponse
)

router = APIRouter(
    prefix="/devices",
    tags=["Devices"]
)

@router.post("/", response_model=DeviceResponse)
async def create_device(
    device: DeviceCreate,
    db: Session = Depends(get_db)
):

    db_device = Device(**device.dict())

    db.add(db_device)

    db.commit()

    db.refresh(db_device)

    return db_device

@router.get("/", response_model=list[DeviceResponse])
async def get_devices(
    db: Session = Depends(get_db)
):

    return db.query(Device).all()