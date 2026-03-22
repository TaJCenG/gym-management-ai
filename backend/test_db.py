import pymysql
from app.core.config import settings

try:
    connection = pymysql.connect(
        host=settings.DB_HOST,
        port=settings.DB_PORT,
        user=settings.DB_USER,
        password=settings.DB_PASSWORD,
        database=settings.DB_NAME
    )
    print("✅ Successfully connected to MySQL database!")
    connection.close()
except Exception as e:
    print("❌ Connection failed:", e)