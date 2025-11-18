from fastapi import APIRouter, HTTPException
from ..db import SessionLocal
from ..models import Topic
from ..schemas import TopicCreate
router = APIRouter()

@router.post('/')
def create_topic(t: TopicCreate):
    db = SessionLocal()
    topic = Topic(title=t.title, description=t.description)
    db.add(topic); db.commit(); db.refresh(topic)
    return topic

@router.get('/')
def list_topics():
    db = SessionLocal()
    return db.query(Topic).all()

@router.delete('/{topic_id}')
def delete_topic(topic_id: int):
    db = SessionLocal()
    t = db.query(Topic).get(topic_id)
    if not t: raise HTTPException(404,'Not found')
    db.delete(t); db.commit()
    return {'ok': True}
