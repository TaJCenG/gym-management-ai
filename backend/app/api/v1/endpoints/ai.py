from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.ai_service import get_ai_response
from app.models.ai_log import AIInteractionLog
from app.models.user import User
import uuid

router = APIRouter()


class ChatRequest(BaseModel):
    user_phone: Optional[str] = None
    message: str
    session_id: Optional[str] = None


class ChatResponse(BaseModel):
    reply: str
    session_id: str
    recommended_plan: Optional[str] = None
    recommended_class_id: Optional[int] = None
    recommended_trainer_id: Optional[int] = None


@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest, db: Session = Depends(get_db)):
    # Get or create session_id
    session_id = request.session_id or str(uuid.uuid4())

    # Retrieve previous messages for this session (last 10)
    logs = db.query(AIInteractionLog).filter(
        AIInteractionLog.session_id == session_id
    ).order_by(AIInteractionLog.created_at.desc()).limit(10).all()
    logs.reverse()  # oldest first

    # Build conversation history in OpenAI format
    history = []
    for log in logs:
        history.append({"role": "user", "content": log.user_message})
        history.append({"role": "assistant", "content": log.ai_response})

    # Get AI reply
    ai_reply = get_ai_response(request.message, history)

    # Determine if user is known (by phone)
    user_id = None
    if request.user_phone:
        user = db.query(User).filter(User.phone_number == request.user_phone).first()
        if user:
            user_id = user.id

    # Log interaction
    log_entry = AIInteractionLog(
        user_id=user_id,
        session_id=session_id,
        user_message=request.message,
        ai_response=ai_reply,
        recommended_plan=None,  # can be parsed later
        recommended_class_id=None,
        recommended_trainer_id=None
    )
    db.add(log_entry)
    db.commit()

    return ChatResponse(reply=ai_reply, session_id=session_id)