from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import get_db
from app.core.dependencies import get_current_admin
from app.services.analytics_service import AnalyticsService


router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)


@router.get("/most-consulted-documents")
def most_consulted_documents(
    limit: int = 10,
    db: Session = Depends(get_db),
    current_admin=Depends(get_current_admin),
):
    return AnalyticsService.most_consulted_documents(db, limit)


@router.get("/most-frequent-questions")
def most_frequent_questions(
    limit: int = 10,
    db: Session = Depends(get_db),
    current_admin=Depends(get_current_admin),
):
    return AnalyticsService.most_frequent_questions(db, limit)


@router.get("/unanswered-questions")
def unanswered_questions(
    limit: int = 50,
    db: Session = Depends(get_db),
    current_admin=Depends(get_current_admin),
):
    return AnalyticsService.unanswered_questions(db, limit)


@router.get("/coverage-by-collection")
def coverage_by_collection(
    db: Session = Depends(get_db),
    current_admin=Depends(get_current_admin),
):
    return AnalyticsService.coverage_by_collection(db)


@router.get("/response-stats")
def response_stats(
    db: Session = Depends(get_db),
    current_admin=Depends(get_current_admin),
):
    return AnalyticsService.response_stats(db)