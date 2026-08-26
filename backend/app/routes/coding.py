from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.coding_progress import CodingProgress

router = APIRouter(
    prefix="/coding",
    tags=["Coding Progress"]
)


@router.post("/save")
def save_progress(data: dict, db: Session = Depends(get_db)):

    progress = db.query(CodingProgress).filter(
        CodingProgress.user_id == data["user_id"]
    ).first()

    total = (
        data["easy"] +
        data["medium"] +
        data["hard"]
    )

    if progress:

        progress.easy = data["easy"]
        progress.medium = data["medium"]
        progress.hard = data["hard"]
        progress.total = total
        progress.streak = data["streak"]

    else:

        progress = CodingProgress(

            user_id=data["user_id"],

            easy=data["easy"],

            medium=data["medium"],

            hard=data["hard"],

            total=total,

            streak=data["streak"]

        )

        db.add(progress)

    db.commit()

    return {
        "message": "Coding progress saved successfully."
    }


@router.get("/{user_id}")
def get_progress(user_id: int, db: Session = Depends(get_db)):

    progress = db.query(CodingProgress).filter(
        CodingProgress.user_id == user_id
    ).first()

    if not progress:

        return {

            "easy": 0,

            "medium": 0,

            "hard": 0,

            "total": 0,

            "streak": 0

        }

    return progress