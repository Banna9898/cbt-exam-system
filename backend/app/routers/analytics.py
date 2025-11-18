from fastapi import APIRouter
from ..db import SessionLocal
from ..models import Attempt, User, Topic, Exam
from sqlalchemy import func

router = APIRouter()

@router.get('/dashboard')
def dashboard():
    db = SessionLocal()
    users = db.query(func.count(User.id)).scalar()
    topics = db.query(func.count(Topic.id)).scalar()
    exams = db.query(func.count(Exam.id)).scalar()
    attempts = db.query(func.count(Attempt.id)).scalar()
    avg_score = db.query(func.avg(Attempt.score)).scalar() or 0
    return {'users': users, 'topics': topics, 'exams': exams, 'attempts': attempts, 'avg_score': float(avg_score)}
