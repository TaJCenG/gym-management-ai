import os
from langchain_nvidia_ai_endpoints import ChatNVIDIA
from app.core.config import settings

# Set NVIDIA API key from environment
os.environ["NVIDIA_API_KEY"] = settings.NVIDIA_API_KEY

# Initialize the model (adjust model name if needed)
model = ChatNVIDIA(model="meta/llama-3.1-405b-instruct")

SYSTEM_PROMPT = """You are a friendly fitness assistant for a gym. Your goal is to help users set up a fitness plan and encourage them to book a trial session. Ask about:
- Fitness goal (weight loss, muscle gain, endurance, general)
- Experience level (beginner, intermediate, advanced)
- Age, weight (optional)
- Any injuries or limitations
- Preferred days/times for training

After gathering enough info, summarize and recommend a personalized workout plan (4-week beginner plan, etc.) and suggest a class or trainer. Always end with a prompt to book a trial session.

Keep responses concise, motivating, and friendly.
"""

def get_ai_response(user_message: str, conversation_history: list) -> str:
    """
    Send user message and conversation history to NVIDIA model and return the AI's reply.
    conversation_history is a list of dicts with 'role' and 'content'.
    """
    # Build messages: system + history + new user message
    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    messages.extend(conversation_history)
    messages.append({"role": "user", "content": user_message})

    try:
        # Invoke the model (non‑streaming)
        response = model.invoke(messages)
        return response.content
    except Exception as e:
        print(f"NVIDIA API error: {e}")
        return "Sorry, I'm having trouble right now. Please try again later."