from app.core.database import SessionLocal
from app.models.trainer import Trainer
from app.models.gym_class import GymClass
from datetime import time


def seed_data():
    db = SessionLocal()

    # ----- Trainers -----
    trainers_data = [
        {
            "name": "Alex Johnson",
            "specialization": "Weight Loss & HIIT",
            "bio": "Certified personal trainer with 8 years experience. Specializes in high-intensity workouts.",
            "profile_pic": "https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=400&auto=format' WHERE name = 'Alex Johnson",
            "is_active": True
        },
        {
            "name": "Samantha Lee",
            "specialization": "Yoga & Flexibility",
            "bio": "Yoga instructor with background in physiotherapy. Helps with injury recovery and flexibility.",
            "profile_pic": "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&auto=format' WHERE name = 'Samantha Lee",
            "is_active": True
        },
        {
            "name": "Mike Chen",
            "specialization": "Strength Training",
            "bio": "Former powerlifter, now coach for muscle gain and strength.",
            "profile_pic": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&auto=format' WHERE name = 'Mike Chen",
            "is_active": True
        }
    ]

    trainer_objs = []
    for t_data in trainers_data:
        existing = db.query(Trainer).filter(Trainer.name == t_data["name"]).first()
        if not existing:
            trainer = Trainer(**t_data)
            db.add(trainer)
            trainer_objs.append(trainer)
        else:
            trainer_objs.append(existing)
    db.commit()

    # Refresh to get IDs for trainers that were just inserted
    for trainer in trainer_objs:
        db.refresh(trainer)

    # ----- Classes -----
    # Mapping trainer names to IDs
    trainer_map = {t.name: t.id for t in trainer_objs}

    classes_data = [
        {
            "name": "HIIT Blast",
            "description": "30 minutes of intense interval training to burn fat.",
            "trainer_id": trainer_map["Alex Johnson"],
            "capacity": 15,
            "duration_minutes": 30,
            "start_time": time(8, 0),
            "end_time": time(8, 30),
            "days_of_week": "Mon,Wed,Fri",
            "is_active": True
        },
        {
            "name": "Morning Yoga",
            "description": "Start your day with gentle yoga and stretching.",
            "trainer_id": trainer_map["Samantha Lee"],
            "capacity": 20,
            "duration_minutes": 45,
            "start_time": time(7, 0),
            "end_time": time(7, 45),
            "days_of_week": "Tue,Thu",
            "is_active": True
        },
        {
            "name": "Strength Fundamentals",
            "description": "Learn proper form for compound lifts.",
            "trainer_id": trainer_map["Mike Chen"],
            "capacity": 10,
            "duration_minutes": 60,
            "start_time": time(17, 0),
            "end_time": time(18, 0),
            "days_of_week": "Mon,Wed",
            "is_active": True
        },
        {
            "name": "Evening HIIT",
            "description": "After-work HIIT session to relieve stress.",
            "trainer_id": trainer_map["Alex Johnson"],
            "capacity": 15,
            "duration_minutes": 30,
            "start_time": time(18, 0),
            "end_time": time(18, 30),
            "days_of_week": "Tue,Thu",
            "is_active": True
        }
    ]

    for c_data in classes_data:
        existing = db.query(GymClass).filter(
            GymClass.name == c_data["name"],
            GymClass.trainer_id == c_data["trainer_id"]
        ).first()
        if not existing:
            gym_class = GymClass(**c_data)
            db.add(gym_class)

    db.commit()
    print("✅ Seed data inserted successfully (duplicates skipped)!")
    db.close()


if __name__ == "__main__":
    seed_data()