from sqlalchemy import Column, Integer, String
from app.database.database import Base

class Company(Base):

    __tablename__ = "companies"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String)

    role = Column(String)

    package = Column(String)

    difficulty = Column(String)

    category = Column(String)