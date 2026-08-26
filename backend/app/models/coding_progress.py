from sqlalchemy import Column, Integer, ForeignKey, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class CodingProgress(Base):

    __tablename__ = "coding_progress"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    easy = Column(Integer, default=0)

    medium = Column(Integer, default=0)

    hard = Column(Integer, default=0)

    total = Column(Integer, default=0)

    streak = Column(Integer, default=0)

    created_at = Column(DateTime(timezone=True), server_default=func.now())