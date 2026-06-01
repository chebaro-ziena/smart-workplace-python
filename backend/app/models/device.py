from sqlalchemy import Column, Integer, String

from app.db.database import Base

class Device(Base):

    __tablename__ = "devices"

    id = Column(Integer, primary_key=True)

    name = Column(String)

    status = Column(String)