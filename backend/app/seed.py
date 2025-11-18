from .db import SessionLocal
from .models import User
from .auth import get_password_hash

def seed_admin():
    db = SessionLocal()
    admin = db.query(User).filter(User.email=='admin@cbt.com').first()
    if not admin:
        a = User(name='Admin', email='admin@cbt.com', mobile='', password_hash=get_password_hash('admin123'), is_admin=True, approved='approved')
        db.add(a); db.commit()
