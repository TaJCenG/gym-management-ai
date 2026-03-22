from app.core.database import SessionLocal
from app.models.admin import Admin
from app.core.security import get_password_hash

def create_admin():
    db = SessionLocal()
    admin = db.query(Admin).filter(Admin.email == "admin@example.com").first()
    if not admin:
        admin = Admin(
            email="admin@example.com",
            password_hash=get_password_hash("admin123"),
            name="Super Admin",
            role="super"
        )
        db.add(admin)
        db.commit()
        print("Admin created (email: admin@example.com, password: admin123)")
    else:
        print("Admin already exists")
    db.close()

if __name__ == "__main__":
    create_admin()