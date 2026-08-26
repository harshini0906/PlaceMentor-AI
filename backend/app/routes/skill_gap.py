from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import json

from app.database.database import get_db
from app.models.resume import Resume

router = APIRouter(
    prefix="/skill-gap",
    tags=["Skill Gap"]
)


@router.get("/{user_id}")
def get_skill_gap(
    user_id: int,
    db: Session = Depends(get_db)
):

    resume = (
        db.query(Resume)
        .filter(Resume.user_id == user_id)
        .order_by(Resume.id.desc())
        .first()
    )

    if not resume:

        return {

            "match_percentage": 0,

            "current_skills": [],

            "missing_skills": [],

            "certifications": [],

            "learn_next": []

        }

    try:

        analysis = json.loads(resume.ai_analysis)

    except Exception:

        analysis = {}

    current_skills = analysis.get("strengths", [])

    missing_skills = analysis.get("missing_skills", [])

    total = len(current_skills) + len(missing_skills)

    if total == 0:

        match_percentage = 0

    else:

        match_percentage = int(

            (len(current_skills) / total) * 100

        )

    certifications = []

    for skill in missing_skills:

        certifications.append(

            f"Complete a certification in {skill}"

        )

    learn_next = []

    for skill in missing_skills:

        learn_next.append(

            f"Learn {skill} through projects and practice."

        )

    return {

        "match_percentage": match_percentage,

        "current_skills": current_skills,

        "missing_skills": missing_skills,

        "certifications": certifications,

        "learn_next": learn_next

    }