from app.db.database import engine

from app.models.employee import Employee
from app.models.room import Room
from app.models.device import Device
from app.models.user import User

from app.db.database import Base

Base.metadata.create_all(bind=engine)