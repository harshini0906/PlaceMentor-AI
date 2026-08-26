from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import json

from app.database.database import get_db

from app.models.resume import Resume
from app.models.developer_profile import DeveloperProfile

from app.utils.company_ai import generate_company_preparation

router = APIRouter(
    prefix="/company",
    tags=["Company Preparation"]
)


@router.get("/{user_id}")
def get_company_preparation(
    user_id: int,
    db: Session = Depends(get_db)
):

    # -----------------------------
    # Latest Resume
    # -----------------------------

    resume = (
        db.query(Resume)
        .filter(
            Resume.user_id == user_id
        )
        .order_by(
            Resume.created_at.desc()
        )
        .first()
    )

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found."
        )

    # -----------------------------
    # Developer Profile
    # -----------------------------

    developer = (
        db.query(DeveloperProfile)
        .filter(
            DeveloperProfile.user_id == user_id
        )
        .first()
    )

    company = "Google"

    if developer:

        if developer.target_company:

            company = developer.target_company

    # -----------------------------
    # Resume Analysis
    # -----------------------------

    try:

        analysis = json.loads(
            resume.ai_analysis
        )

    except:

        analysis = {}

    # -----------------------------
    # Generate AI Preparation
    # -----------------------------

    preparation = generate_company_preparation(

        company=company,

        resume_analysis=analysis,

        resume_text=resume.extracted_text

    )

    return {

        "company": company,

        **preparation

    }