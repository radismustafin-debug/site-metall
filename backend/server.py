from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
import resend
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend configuration
resend.api_key = os.environ.get('RESEND_API_KEY')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
RECIPIENT_EMAIL = os.environ.get('RECIPIENT_EMAIL', 'onboarding@resend.dev')

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Models
class QuizAnswers(BaseModel):
    purpose: str  # vegetables, flowers, seedlings, all
    size: str  # 3x4, 3x6, 3x8, 3x10
    durability: str  # standard, reinforced
    budget: str  # under25, 25to30, over30
    options: List[str] = []  # auto_vent, auto_water, thermometer

class LeadCreate(BaseModel):
    name: str
    phone: str
    city: str
    quiz_answers: QuizAnswers
    recommended_model: Optional[str] = None

class Lead(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    city: str
    quiz_answers: QuizAnswers
    recommended_model: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class GreenhouseModel(BaseModel):
    id: str
    name: str
    price_from: int
    frame: str
    step: str
    description: str
    features: List[str]
    image_url: str

# Greenhouse models data
GREENHOUSE_MODELS = [
    {
        "id": "standart",
        "name": "Стандарт",
        "price_from": 20000,
        "frame": "20x20",
        "step": "1 метр",
        "description": "Оптимальный выбор для начинающих садоводов",
        "features": ["Оцинкованный каркас", "2 двери", "2 форточки", "Гарантия 3 года"],
        "image_url": "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800"
    },
    {
        "id": "standart-usilennaya",
        "name": "Стандарт Усиленная",
        "price_from": 21500,
        "frame": "20x20",
        "step": "65 см",
        "description": "Усиленный каркас для снежных зим",
        "features": ["Усиленный каркас", "Шаг дуг 65см", "2 двери", "2 форточки", "Гарантия 5 лет"],
        "image_url": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800"
    },
    {
        "id": "bogatyr",
        "name": "Богатырь",
        "price_from": 23500,
        "frame": "25x25",
        "step": "65 см",
        "description": "Надёжная конструкция для любых условий",
        "features": ["Труба 25x25", "Повышенная прочность", "2 двери", "2 форточки", "Гарантия 7 лет"],
        "image_url": "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800"
    },
    {
        "id": "premium",
        "name": "Премиум",
        "price_from": 29000,
        "frame": "40x20",
        "step": "65 см",
        "description": "Премиальное качество для требовательных садоводов",
        "features": ["Труба 40x20", "Максимальная прочность", "2 двери", "2 форточки", "Гарантия 10 лет"],
        "image_url": "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800"
    },
    {
        "id": "domikom",
        "name": "Домиком",
        "price_from": 32000,
        "frame": "40x20",
        "step": "65 см",
        "description": "Прямостенная теплица с двускатной крышей",
        "features": ["Прямые стены", "Двускатная крыша", "Больше полезной площади", "Гарантия 10 лет"],
        "image_url": "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800"
    }
]

def recommend_model(answers: QuizAnswers) -> dict:
    """Recommend greenhouse model based on quiz answers"""
    budget = answers.budget
    durability = answers.durability
    
    # Logic for recommendation
    if budget == "over30":
        if durability == "reinforced":
            return next(m for m in GREENHOUSE_MODELS if m["id"] == "premium")
        return next(m for m in GREENHOUSE_MODELS if m["id"] == "domikom")
    elif budget == "25to30":
        if durability == "reinforced":
            return next(m for m in GREENHOUSE_MODELS if m["id"] == "bogatyr")
        return next(m for m in GREENHOUSE_MODELS if m["id"] == "premium")
    else:  # under25
        if durability == "reinforced":
            return next(m for m in GREENHOUSE_MODELS if m["id"] == "standart-usilennaya")
        return next(m for m in GREENHOUSE_MODELS if m["id"] == "standart")

async def send_lead_email(lead: Lead):
    """Send email notification about new lead"""
    purpose_map = {
        "vegetables": "Овощи",
        "flowers": "Цветы",
        "seedlings": "Рассада",
        "all": "Всё вместе"
    }
    size_map = {
        "3x4": "3×4 м (маленький)",
        "3x6": "3×6 м (средний)",
        "3x8": "3×8 м (большой)",
        "3x10": "3×10 м (очень большой)"
    }
    durability_map = {
        "standard": "Стандартная",
        "reinforced": "Усиленная (для снежных зим)"
    }
    budget_map = {
        "under25": "До 25 000 ₽",
        "25to30": "25 000 - 30 000 ₽",
        "over30": "Более 30 000 ₽"
    }
    options_map = {
        "auto_vent": "Автоматическая форточка",
        "auto_water": "Автополив",
        "thermometer": "Термометр"
    }
    
    options_list = ", ".join([options_map.get(o, o) for o in lead.quiz_answers.options]) or "Не выбрано"
    
    html_content = f"""
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #1a7f37; border-bottom: 2px solid #1a7f37; padding-bottom: 10px;">
            🌱 Новая заявка на теплицу
        </h1>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #333; margin-top: 0;">Контактные данные</h2>
            <p><strong>Имя:</strong> {lead.name}</p>
            <p><strong>Телефон:</strong> {lead.phone}</p>
            <p><strong>Город:</strong> {lead.city}</p>
        </div>
        
        <div style="background: #e8f5e9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #1a7f37; margin-top: 0;">Ответы на квиз</h2>
            <p><strong>Назначение:</strong> {purpose_map.get(lead.quiz_answers.purpose, lead.quiz_answers.purpose)}</p>
            <p><strong>Размер:</strong> {size_map.get(lead.quiz_answers.size, lead.quiz_answers.size)}</p>
            <p><strong>Прочность:</strong> {durability_map.get(lead.quiz_answers.durability, lead.quiz_answers.durability)}</p>
            <p><strong>Бюджет:</strong> {budget_map.get(lead.quiz_answers.budget, lead.quiz_answers.budget)}</p>
            <p><strong>Доп. опции:</strong> {options_list}</p>
        </div>
        
        <div style="background: #fff3e0; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #e65100; margin-top: 0;">Рекомендованная модель</h2>
            <p style="font-size: 18px; font-weight: bold;">{lead.recommended_model}</p>
        </div>
        
        <p style="color: #666; font-size: 12px; margin-top: 30px;">
            Заявка получена: {lead.created_at}
        </p>
    </div>
    """
    
    params = {
        "from": SENDER_EMAIL,
        "to": [RECIPIENT_EMAIL],
        "subject": f"🌱 Новая заявка на теплицу от {lead.name}",
        "html": html_content
    }
    
    try:
        email = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Email sent successfully: {email.get('id')}")
        return email
    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
        return None

# Routes
@api_router.get("/")
async def root():
    return {"message": "Greenhouse Quiz API"}

@api_router.get("/models", response_model=List[dict])
async def get_models():
    """Get all greenhouse models"""
    return GREENHOUSE_MODELS

@api_router.post("/recommend")
async def get_recommendation(answers: QuizAnswers):
    """Get recommended model based on quiz answers"""
    model = recommend_model(answers)
    return {"recommended_model": model}

@api_router.post("/leads", response_model=Lead)
async def create_lead(lead_data: LeadCreate):
    """Create a new lead from quiz submission"""
    # Get recommendation
    model = recommend_model(lead_data.quiz_answers)
    
    # Create lead object
    lead = Lead(
        name=lead_data.name,
        phone=lead_data.phone,
        city=lead_data.city,
        quiz_answers=lead_data.quiz_answers,
        recommended_model=model["name"]
    )
    
    # Save to database
    doc = lead.model_dump()
    await db.leads.insert_one(doc)
    
    # Send email notification (non-blocking)
    asyncio.create_task(send_lead_email(lead))
    
    return lead

@api_router.get("/leads", response_model=List[Lead])
async def get_leads():
    """Get all leads (admin endpoint)"""
    leads = await db.leads.find({}, {"_id": 0}).to_list(1000)
    return leads

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
