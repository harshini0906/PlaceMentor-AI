from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import json

from app.database.database import get_db
from app.models.user import User
from app.models.resume import Resume
from app.models.developer_profile import DeveloperProfile

router = APIRouter(
    prefix="/profile",
    tags=["Profile"]
)


@router.get("/{user_id}")
def get_profile(
    user_id: int,
    db: Session = Depends(get_db)
):

    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    resume = (
        db.query(Resume)
        .filter(Resume.user_id == user_id)
        .order_by(Resume.created_at.desc())
        .first()
    )

    developer = (
        db.query(DeveloperProfile)
        .filter(DeveloperProfile.user_id == user_id)
        .first()
    )

    profile = {

        "name": user.full_name,
        "email": user.email,

        # IMPORTANT
        "resume_uploaded": False,

        "resume": None,

        "resume_score": None,
        "ats_score": None,
        "placement_readiness": None,

        "github_username": "",
        "leetcode_username": "",
        "target_company": ""

    }

    # -------------------------------
    # Resume Information
    # -------------------------------

    if resume:

        profile["resume_uploaded"] = True
        profile["resume"] = resume.file_name

        try:

            analysis = json.loads(resume.ai_analysis)

            profile["resume_score"] = analysis.get(
                "resume_score"
            )

            profile["ats_score"] = analysis.get(
                "ats_score"
            )

            profile["placement_readiness"] = analysis.get(
                "placement_readiness"
            )

        except Exception:

            profile["resume_score"] = None
            profile["ats_score"] = None
            profile["placement_readiness"] = None

    # -------------------------------
    # Developer Profile
    # -------------------------------

    if developer:

        profile["github_username"] = (
            developer.github_username or ""
        )

        profile["leetcode_username"] = (
            developer.leetcode_username or ""
        )

        profile["target_company"] = (
            developer.target_company or ""
        )

    return profile