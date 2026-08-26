from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Depends,
    Form,
    HTTPException
)

from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.resume import Resume

from app.utils.pdf_reader import extract_text
from app.utils.groq_ai import analyze_resume

import shutil
import os
import json
import uuid

router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)

UPLOAD_FOLDER = os.path.join(
    os.getcwd(),
    "uploads"
)

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

# ------------------------------------------------------
# Upload Resume
# ------------------------------------------------------

@router.post("/upload")
async def upload_resume(
    user_id: int = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF resumes are allowed."
        )

    unique_name = f"{uuid.uuid4()}_{file.filename}"

    file_path = os.path.join(
        UPLOAD_FOLDER,
        unique_name
    )

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )

    resume_text = extract_text(file_path)

    if not resume_text or len(resume_text.strip()) < 100:

        if os.path.exists(file_path):
            os.remove(file_path)

        raise HTTPException(
            status_code=400,
            detail="Unable to extract text from the uploaded PDF."
        )

    analysis = analyze_resume(resume_text)

    resume = Resume(
        user_id=user_id,
        file_name=file.filename,
        file_path=file_path,
        extracted_text=resume_text,
        ai_analysis=json.dumps(analysis)
    )

    db.add(resume)
    db.commit()
    db.refresh(resume)

    return {
        "success": True,
        "message": "Resume Uploaded Successfully",
        "resume_id": resume.id,
        "analysis": analysis
    }


# ------------------------------------------------------
# Latest Resume
# ------------------------------------------------------

@router.get("/{user_id}")
def get_resume(
    user_id: int,
    db: Session = Depends(get_db)
):

    resume = (
        db.query(Resume)
        .filter(Resume.user_id == user_id)
        .order_by(Resume.created_at.desc())
        .first()
    )

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found."
        )

    return {
        "id": resume.id,
        "file_name": resume.file_name,
        "created_at": resume.created_at,
        "analysis": json.loads(resume.ai_analysis)
    }


# ------------------------------------------------------
# Resume History
# ------------------------------------------------------

@router.get("/history/{user_id}")
def resume_history(
    user_id: int,
    db: Session = Depends(get_db)
):

    resumes = (
        db.query(Resume)
        .filter(Resume.user_id == user_id)
        .order_by(Resume.created_at.desc())
        .all()
    )

    history = []

    for resume in resumes:

        try:
            analysis = json.loads(resume.ai_analysis)
        except:
            analysis = {}

        history.append({

            "id": resume.id,

            "file_name": resume.file_name,

            "created_at": resume.created_at.strftime(
                "%d %b %Y, %I:%M %p"
            ),

            "resume_score": analysis.get(
                "resume_score", 0
            ),

            "ats_score": analysis.get(
                "ats_score", 0
            ),

            "placement_readiness": analysis.get(
                "placement_readiness", 0
            ),

            "strengths": analysis.get(
                "strengths", []
            ),

            "weaknesses": analysis.get(
                "weaknesses", []
            ),

            "missing_skills": analysis.get(
                "missing_skills", []
            ),

            "recommended_jobs": analysis.get(
                "recommended_jobs", []
            )

        })

    return history


# ------------------------------------------------------
# View Resume
# ------------------------------------------------------

@router.get("/view/{resume_id}")
def view_resume(
    resume_id: int,
    db: Session = Depends(get_db)
):

    resume = (
        db.query(Resume)
        .filter(Resume.id == resume_id)
        .first()
    )

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found."
        )

    try:
        analysis = json.loads(resume.ai_analysis)
    except:
        analysis = {}

    return {

        "id": resume.id,

        "file_name": resume.file_name,

        "created_at": resume.created_at.strftime(
            "%d %b %Y, %I:%M %p"
        ),

        "resume_score": analysis.get(
            "resume_score", 0
        ),

        "ats_score": analysis.get(
            "ats_score", 0
        ),

        "placement_readiness": analysis.get(
            "placement_readiness", 0
        ),

        "strengths": analysis.get(
            "strengths", []
        ),

        "weaknesses": analysis.get(
            "weaknesses", []
        ),

        "missing_skills": analysis.get(
            "missing_skills", []
        ),

        "recommended_jobs": analysis.get(
            "recommended_jobs", []
        )

    }


# ------------------------------------------------------
# Download Resume
# ------------------------------------------------------

@router.get("/download/{resume_id}")
def download_resume(
    resume_id: int,
    db: Session = Depends(get_db)
):

    resume = (
        db.query(Resume)
        .filter(Resume.id == resume_id)
        .first()
    )

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found."
        )

    if not os.path.exists(resume.file_path):
        raise HTTPException(
            status_code=404,
            detail="Resume file not found."
        )

    return FileResponse(
        path=resume.file_path,
        filename=resume.file_name,
        media_type="application/pdf"
    )


# ------------------------------------------------------
# Delete Resume
# ------------------------------------------------------

@router.delete("/delete/{resume_id}")
def delete_resume(
    resume_id: int,
    db: Session = Depends(get_db)
):

    resume = (
        db.query(Resume)
        .filter(Resume.id == resume_id)
        .first()
    )

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found."
        )

    if os.path.exists(resume.file_path):
        os.remove(resume.file_path)

    db.delete(resume)
    db.commit()

    return {
        "success": True,
        "message": "Resume deleted successfully."
    }