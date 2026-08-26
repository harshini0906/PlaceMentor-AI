from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.resume import Resume
from app.services.skill_gap_service import analyze_skill_gap

router = APIRouter(
    prefix="/skill-gap",
    tags=["Skill Gap Analysis"]
)


@router.get("/{user_id}")
def skill_gap(user_id: int, db: Session = Depends(get_db)):

    resume = (
        db.query(Resume)
        .filter(Resume.user_id == user_id)
        .order_by(Resume.id.desc())
        .first()
    )

    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    result = analyze_skill_gap(resume.extracted_text)

    return result