from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from app.core.database import get_db
from app.models.appointment import Appointment
from app.models.user import User
from app.services.notification_service import send_whatsapp
from app.core.dependencies import get_current_admin
from app.models.admin import Admin

router = APIRouter()

@router.post("/send-reminders")
def send_reminders(db: Session = Depends(get_db), admin: Admin = Depends(get_current_admin)):
    """Send WhatsApp reminders for appointments happening tomorrow."""
    tomorrow = datetime.now().date() + timedelta(days=1)
    appointments = db.query(Appointment).filter(
        Appointment.appointment_date == tomorrow,
        Appointment.status == "booked"
    ).all()
    count = 0
    for apt in appointments:
        user = db.query(User).filter(User.id == apt.user_id).first()
        if user and user.phone_number:
            msg = f"🔔 Reminder: You have a {apt.appointment_date} session at {apt.start_time}. See you soon!"
            send_whatsapp(user.phone_number, msg)
            count += 1
    return {"sent": count}


class Membership:
    pass


@router.post("/send-membership-reminders")
def send_membership_reminders(db: Session = Depends(get_db), admin: Admin = Depends(get_current_admin)):
    threshold = datetime.now().date() + timedelta(days=3)
    expiring = db.query(Membership).filter(
        Membership.end_date <= threshold,
        Membership.is_active == True
    ).all()
    count = 0
    for m in expiring:
        user = db.query(User).filter(User.id == m.user_id).first()
        if user and user.phone_number:
            msg = f"⏰ Your membership expires on {m.end_date}. Renew now to keep training!"
            send_whatsapp(user.phone_number, msg)
            count += 1
    return {"sent": count}