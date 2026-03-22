from twilio.rest import Client
from app.core.config import settings

client = Client(settings.TWILIO_ACCOUNT_SID, settings.TWILIO_AUTH_TOKEN)

def send_whatsapp(to_number: str, message: str):
    """
    Send a WhatsApp message.
    to_number must be in international format, e.g., +1234567890
    """
    if not to_number.startswith('+'):
        to_number = '+' + to_number
    try:
        message = client.messages.create(
            body=message,
            from_=f'whatsapp:{settings.TWILIO_WHATSAPP_FROM}',
            to=f'whatsapp:{to_number}'
        )
        print(f"Message sent: {message.sid}")
        return True
    except Exception as e:
        print(f"Twilio error: {e}")
        return False