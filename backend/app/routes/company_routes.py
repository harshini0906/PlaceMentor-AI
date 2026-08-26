import json

from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.developer_profile import DeveloperProfile
from app.models.resume import Resume
from app.services.company_service import generate_company_preparation

router = APIRouter(
    prefix="/company",
    tags=["Company"]
)


class CompanyRequest(BaseModel):
    user_id: int
    company_name: str


# ==========================================
# Get Current Company Analysis
# ==========================================

@router.get("/{user_id}")
def get_company(
    user_id: int,
    db: Session = Depends(get_db)
):

    profile = (
        db.query(DeveloperProfile)
        .filter(DeveloperProfile.user_id == user_id)
        .first()
    )

    if not profile:

        return {
            "target_company": "",
            "analysis": None
        }

    analysis = None

    if profile.company_analysis:

        try:
            analysis = json.loads(profile.company_analysis)
        except:
            analysis = None

    return {
        "target_company": profile.target_company,
        "analysis": analysis
    }


# ==========================================
# Generate Company Preparation
# ==========================================

@router.post("/analyze")
def analyze_company(
    request: CompanyRequest,
    db: Session = Depends(get_db)
):

    resume = (
        db.query(Resume)
        .filter(Resume.user_id == request.user_id)
        .order_by(Resume.created_at.desc())
        .first()
    )

    if not resume:

        raise HTTPException(
            status_code=404,
            detail="Resume not found."
        )

    analysis = generate_company_preparation(
        request.company_name,
        resume.extracted_text
    )

    profile = (
        db.query(DeveloperProfile)
        .filter(DeveloperProfile.user_id == request.user_id)
        .first()
    )

    if profile:

        profile.target_company = request.company_name
        profile.company_analysis = json.dumps(analysis)

    else:

        profile = DeveloperProfile(
            user_id=request.user_id,
            target_company=request.company_name,
            company_analysis=json.dumps(analysis)
        )

        db.add(profile)

    db.commit()

    return analysis


# ==========================================
# Get Company History
# ==========================================

@router.get("/history/{user_id}")
def company_history(
    user_id: int,
    db: Session = Depends(get_db)
):

    profile = (
        db.query(DeveloperProfile)
        .filter(DeveloperProfile.user_id == user_id)
        .first()
    )

    if not profile:

        return {
            "target_company": "",
            "analysis": None
        }

    analysis = None

    if profile.company_analysis:

        try:
            analysis = json.loads(profile.company_analysis)
        except:
            analysis = None

    return {
        "target_company": profile.target_company,
        "analysis": analysis
    }