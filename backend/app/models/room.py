from sqlalchemy import Column, Integer, String, Boolean

from app.db.database import Base

class Room(Base):

    __tablename__ = "rooms"

    id = Column(Integer, primary_key=True)

    name = Column(String)

    available = Column(Boolean, default=True)