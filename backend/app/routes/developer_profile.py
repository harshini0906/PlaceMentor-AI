from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import json

from app.database.database import get_db
from app.models.developer_profile import DeveloperProfile

from app.utils.github_api import get_github_profile
from app.utils.leetcode_api import get_leetcode_profile
from app.utils.developer_ai import analyze_developer_profile

router = APIRouter(
    prefix="/developer",
    tags=["Developer Profile"]
)


@router.get("/{user_id}")
def get_profile(
    user_id: int,
    db: Session = Depends(get_db)
):

    profile = (
        db.query(DeveloperProfile)
        .filter(DeveloperProfile.user_id == user_id)
        .first()
    )

    if not profile:
        return {}

    return {

        "github_username": profile.github_username,

        "leetcode_username": profile.leetcode_username,

        "target_company": profile.target_company,

        "github_analysis":
            json.loads(profile.github_analysis)
            if profile.github_analysis
            else None,

        "leetcode_analysis":
            json.loads(profile.leetcode_analysis)
            if profile.leetcode_analysis
            else None,

        "developer_score": profile.developer_score

    }


@router.post("/save")
def save_profile(
    data: dict,
    db: Session = Depends(get_db)
):

    profile = (
        db.query(DeveloperProfile)
        .filter(
            DeveloperProfile.user_id == data["user_id"]
        )
        .first()
    )

    if profile:

        profile.github_username = data.get("github_username")
        profile.leetcode_username = data.get("leetcode_username")
        profile.target_company = data.get("target_company")

    else:

        profile = DeveloperProfile(

            user_id=data["user_id"],

            github_username=data.get("github_username"),

            leetcode_username=data.get("leetcode_username"),

            target_company=data.get("target_company")

        )

        db.add(profile)

    db.commit()

    return {

        "message": "Profile Saved Successfully"

    }


@router.post("/analyze")
def analyze_profile(
    data: dict,
    db: Session = Depends(get_db)
):

    github_username = data.get("github")
    leetcode_username = data.get("leetcode")
    company = data.get("company")

    if not github_username:

        raise HTTPException(

            status_code=400,

            detail="GitHub username is required."

        )

    github = get_github_profile(github_username)

    leetcode = None

    if leetcode_username:

        leetcode = get_leetcode_profile(
            leetcode_username
        )

    analysis = analyze_developer_profile(

        github,

        leetcode,

        company

    )

    github["leetcode"] = leetcode

    # -----------------------------
    # Save Analysis
    # -----------------------------

    profile = (

        db.query(DeveloperProfile)

        .filter(

            DeveloperProfile.github_username == github_username

        )

        .first()

    )

    if profile:

        profile.github_analysis = json.dumps(github)

        profile.leetcode_analysis = json.dumps(leetcode)

        profile.developer_score = analysis.get(

            "github_score",

            0

        )

        db.commit()

    return {

        "github": github,

        "analysis": analysis

    }