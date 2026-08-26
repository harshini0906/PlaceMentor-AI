from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import json

from app.database.database import get_db

from app.models.resume import Resume
from app.models.developer_profile import DeveloperProfile

from app.utils.groq_ai import generate_job_recommendations

def get_company_link(company):

    company_links = {

        "Google":
            "https://careers.google.com",

        "Microsoft":
            "https://careers.microsoft.com",

        "Amazon":
            "https://www.amazon.jobs",

        "Apple":
            "https://jobs.apple.com",

        "Meta":
            "https://www.metacareers.com",

        "Adobe":
            "https://careers.adobe.com",

        "Infosys":
            "https://www.infosys.com/careers",

        "TCS":
            "https://www.tcs.com/careers",

        "Wipro":
            "https://careers.wipro.com",

        "Accenture":
            "https://www.accenture.com/in-en/careers"

    }


    if not company:
        return "#"


    for name, link in company_links.items():

        if name.lower() in company.lower():

            return link


    return "#"

router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"]
)


@router.get("/{user_id}")
def get_jobs(
    user_id: int,
    db: Session = Depends(get_db)
):

    # -----------------------------
    # Get Latest Resume
    # -----------------------------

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

    # -----------------------------
    # Get Developer Profile
    # -----------------------------

    developer = (
        db.query(DeveloperProfile)
        .filter(DeveloperProfile.user_id == user_id)
        .first()
    )

    # -----------------------------
    # Resume AI Analysis
    # -----------------------------

    try:
        analysis = json.loads(resume.ai_analysis)
    except Exception:
        analysis = {}

    # -----------------------------
    # Target Company
    # -----------------------------

    company = "Google"

    if developer:

        if developer.target_company:

            company = developer.target_company.strip()

    # -----------------------------
    # Generate AI Jobs
    # -----------------------------

    jobs = generate_job_recommendations(

        company=company,

        resume_analysis=analysis,

        resume_text=resume.extracted_text

    )

    # -----------------------------
    # Return Response
    # -----------------------------

    return {

    "company": company,

    "jobs": [

        {

            **job,

            "career_link":

                job.get(
                    "career_link"
                )
                or get_company_link(
                    job.get("company")
                )

        }

        for job in jobs

    ]

}