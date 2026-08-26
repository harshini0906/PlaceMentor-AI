from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.database.database import Base

class StudentProfile(Base):
    __tablename__ = "student_profiles"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    college = Column(String(200))
    department = Column(String(100))
    year = Column(String(20))
    cgpa = Column(Float)

    phone = Column(String(20))
    city = Column(String(100))

    skills = Column(String(500))

    career_goal = Column(String(500))