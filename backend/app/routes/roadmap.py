from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import json

from app.database.database import get_db
from app.models.resume import Resume
from app.utils.groq_ai import generate_roadmap

router = APIRouter(
    prefix="/roadmap",
    tags=["Roadmap"]
)


@router.get("/{user_id}")
def get_roadmap(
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

    try:
        analysis = json.loads(resume.ai_analysis)
    except Exception:
        analysis = {}

    ai_result = generate_roadmap(analysis)

    return {

        "goal": ai_result.get(
            "goal",
            "Software Engineer"
        ),

        "overall_progress": ai_result.get(
            "overall_progress",
            60
        ),

        "missing_skills": analysis.get(
            "missing_skills",
            []
        ),

        "weeks": [

            {
                "week": 1,
                "title": ai_result.get(
                    "week1_title",
                    "Programming Fundamentals"
                ),
                "tasks": ai_result.get(
                    "week1",
                    []
                )
            },

            {
                "week": 2,
                "title": ai_result.get(
                    "week2_title",
                    "Data Structures"
                ),
                "tasks": ai_result.get(
                    "week2",
                    []
                )
            },

            {
                "week": 3,
                "title": ai_result.get(
                    "week3_title",
                    "Projects"
                ),
                "tasks": ai_result.get(
                    "week3",
                    []
                )
            },

            {
                "week": 4,
                "title": ai_result.get(
                    "week4_title",
                    "Placement Preparation"
                ),
                "tasks": ai_result.get(
                    "week4",
                    []
                )
            }

        ],

        "resources": [

            {
                "name": "LeetCode",
                "url": "https://leetcode.com"
            },

            {
                "name": "TakeUForward",
                "url": "https://takeuforward.org"
            },

            {
                "name": "NeetCode",
                "url": "https://neetcode.io"
            },

            {
                "name": "Roadmap.sh",
                "url": "https://roadmap.sh"
            },

            {
                "name": "GeeksforGeeks",
                "url": "https://www.geeksforgeeks.org"
            }

        ],

        "recommendation": ai_result.get(
            "recommendation",
            "Complete all four weeks before attending placement interviews."
        )

    }