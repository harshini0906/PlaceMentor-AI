from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.resume import Resume
from app.utils.groq_ai import generate_interview_questions

router = APIRouter(
    prefix="/interview",
    tags=["Interview"]
)


@router.get("/{user_id}")
def get_interview(user_id: int, db: Session = Depends(get_db)):

    resume = (
        db.query(Resume)
        .filter(Resume.user_id == user_id)
        .order_by(Resume.created_at.desc())
        .first()
    )

    if not resume:

        raise HTTPException(
            status_code=404,
            detail="Please upload your resume first."
        )

    if not resume.extracted_text:

        raise HTTPException(
            status_code=400,
            detail="Resume text not found."
        )

    interview = generate_interview_questions(
        resume.extracted_text
    )

    return {

        "success": True,

        "candidate": resume.file_name,

        "total_questions": (

            len(interview.get("technical", []))
            + len(interview.get("projects", []))
            + len(interview.get("programming", []))
            + len(interview.get("hr", []))
        ),

        "technical": interview.get(
            "technical",
            []
        ),

        "projects": interview.get(
            "projects",
            []
        ),

        "programming": interview.get(
            "programming",
            []
        ),

        "hr": interview.get(
            "hr",
            []
        ),

        "skills": interview.get(
            "skills",
            []
        ),

        "tips": interview.get(
            "tips",
            []
        )

    }