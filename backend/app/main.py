from fastapi import FastAPI
from . import models, db, auth, routers

app = FastAPI(title='CBT Exam API')

@app.on_event("startup")
def on_start():
    db.init_db()
    # seed admin if not present
    from .seed import seed_admin
    seed_admin()

app.include_router(auth.router, prefix='/auth', tags=['auth'])
app.include_router(routers.users.router, prefix='/users', tags=['users'])
app.include_router(routers.topics.router, prefix='/topics', tags=['topics'])
app.include_router(routers.exams.router, prefix='/exams', tags=['exams'])
app.include_router(routers.analytics.router, prefix='/analytics', tags=['analytics'])
