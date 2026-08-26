from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.database import Base, engine

# Models
from app.models.user import User
from app.models.resume import Resume
from app.models.placement_score import PlacementScore
from app.models.coding_progress import CodingProgress
from app.models.developer_profile import DeveloperProfile
from app.models.company import Company

# Routers
from app.routes.auth import router as auth_router
from app.routes.profile import router as profile_router
from app.routes.resume import router as resume_router
from app.routes.jobs import router as jobs_router
from app.routes.skill_gap import router as skill_gap_router
from app.routes.interview import router as interview_router
from app.routes.coding import router as coding_router
from app.routes.developer_profile import router as developer_router
from app.routes.roadmap import router as roadmap_router
from app.routes.skill_gap_ai import router as skill_gap_ai_router
from app.routes import jobs
from app.routes import company
from app.routes.company_routes import router as company_router

from app.database.database import create_tables

app = FastAPI()

create_tables()

# Create all database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="PlaceMentor AI",
    version="1.0.0",
    description="AI Powered Placement Preparation Platform"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to PlaceMentor AI Backend 🚀"
    }


# Authentication
app.include_router(auth_router)

# User Profile
app.include_router(profile_router)

# Resume Analysis & Resume History
app.include_router(resume_router)

# Skill Gap
app.include_router(skill_gap_router)

# AI Skill Gap (if used)
app.include_router(skill_gap_ai_router)

# AI Interview
app.include_router(interview_router)

# Learning Roadmap
app.include_router(roadmap_router)

# Job Recommendations
app.include_router(jobs_router)

# Coding Progress
app.include_router(coding_router)

# Developer Profile
app.include_router(developer_router)

app.include_router(company.router)

app.include_router(company_router)

