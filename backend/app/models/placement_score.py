from sqlalchemy import Column, Integer, Float, ForeignKey
from app.database.database import Base

class PlacementScore(Base):
    __tablename__ = "placement_scores"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    resume_score = Column(Float)
    cgpa_score = Column(Float)
    skills_score = Column(Float)
    coding_score = Column(Float)
    interview_score = Column(Float)

    overall_score = Column(Float)