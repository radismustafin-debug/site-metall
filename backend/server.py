from fastapi import FastAPI, APIRouter, BackgroundTasks, Header, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
import re
import html
import resend
from pathlib import Path
from pydantic import BaseModel, Field, field_validator
from typing import Dict, List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend (email-уведомления о заявках)
resend.api_key = os.environ.get('RESEND_API_KEY')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
RECIPIENT_EMAIL = os.environ.get('RECIPIENT_EMAIL', 'onboarding@resend.dev')

# Токен для чтения заявок (GET /api/leads). Пока не задан — эндпоинт закрыт,
# чтобы база контактов не была доступна анонимно.
ADMIN_TOKEN = os.environ.get('ADMIN_TOKEN')

app = FastAPI(title="StalKarkas Leads API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

BUILDING_TYPE_NAMES = {
    "angary": "Ангар",
    "sklady": "Склад",
    "proizvodstvennye-zdaniya": "Производственное здание",
    "torgovye-tsentry": "Торговое здание",
    "sto": "СТО / автосервис",
    "selskohozyajstvennye": "Сельскохозяйственный объект",
    "zdaniya-iz-metallokonstrukcij": "Здание из металлоконструкций",
    "other": "Другое",
}


class LeadCreate(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    phone: str = Field(min_length=10, max_length=30)
    email: Optional[str] = Field(default=None, max_length=200)
    building_type: Optional[str] = Field(default=None, max_length=100)
    area: Optional[str] = Field(default=None, max_length=50)
    comment: Optional[str] = Field(default=None, max_length=2000)
    page: Optional[str] = Field(default=None, max_length=300)
    form_name: Optional[str] = Field(default=None, max_length=100)
    utm: Dict[str, str] = Field(default_factory=dict)

    @field_validator('phone')
    @classmethod
    def validate_phone(cls, v: str) -> str:
        digits = re.sub(r'\D', '', v)
        if len(digits) < 10:
            raise ValueError('Телефон должен содержать не менее 10 цифр')
        return v

    @field_validator('utm')
    @classmethod
    def validate_utm(cls, v: Dict[str, str]) -> Dict[str, str]:
        allowed = {'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'}
        return {k: str(val)[:200] for k, val in v.items() if k in allowed}


class Lead(LeadCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


def esc(value: Optional[str]) -> str:
    return html.escape(value) if value else "—"


async def send_lead_email(lead: Lead):
    """Email-уведомление менеджеру о новой заявке."""
    building = BUILDING_TYPE_NAMES.get(lead.building_type or "", lead.building_type)
    utm_rows = "".join(
        f"<p><strong>{html.escape(k)}:</strong> {html.escape(v)}</p>" for k, v in (lead.utm or {}).items()
    ) or "<p>Без UTM-меток (прямой заход)</p>"

    html_content = f"""
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #263238; border-bottom: 3px solid #ff6f00; padding-bottom: 10px;">
            Новая заявка с сайта СтальКаркас
        </h1>
        <div style="background: #f5f7f8; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #263238; margin-top: 0;">Контакты</h2>
            <p><strong>Имя:</strong> {esc(lead.name)}</p>
            <p><strong>Телефон:</strong> {esc(lead.phone)}</p>
            <p><strong>Email:</strong> {esc(lead.email)}</p>
        </div>
        <div style="background: #fff3e0; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #e65100; margin-top: 0;">Объект</h2>
            <p><strong>Тип здания:</strong> {esc(building)}</p>
            <p><strong>Площадь:</strong> {esc(lead.area)}</p>
            <p><strong>Комментарий:</strong> {esc(lead.comment)}</p>
        </div>
        <div style="background: #eceff1; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #455a64; margin-top: 0;">Источник</h2>
            <p><strong>Страница:</strong> {esc(lead.page)}</p>
            <p><strong>Форма:</strong> {esc(lead.form_name)}</p>
            {utm_rows}
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 30px;">Заявка получена: {lead.created_at}</p>
    </div>
    """

    params = {
        "from": SENDER_EMAIL,
        "to": [RECIPIENT_EMAIL],
        "subject": f"Заявка: {lead.name} — {building or 'тип не указан'}",
        "html": html_content,
    }

    try:
        email = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Email sent successfully: {email.get('id')}")
        return email
    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
        return None


@api_router.get("/")
async def root():
    return {"message": "StalKarkas Leads API"}


@api_router.post("/leads", response_model=Lead)
async def create_lead(lead_data: LeadCreate, background_tasks: BackgroundTasks):
    """Приём заявки с любой формы сайта."""
    lead = Lead(**lead_data.model_dump())
    await db.leads.insert_one(lead.model_dump())
    # BackgroundTasks держит ссылку на задачу — письмо не потеряется, а ответ
    # клиенту не ждёт отправки email.
    background_tasks.add_task(send_lead_email, lead)
    logger.info(f"Lead created: {lead.id} from {lead.form_name or 'unknown form'} ({lead.page})")
    return lead


@api_router.get("/leads", response_model=List[Lead])
async def get_leads(
    limit: int = Query(default=200, ge=1, le=1000),
    x_admin_token: Optional[str] = Header(default=None),
):
    """Список заявок (для админки/CRM-интеграции). Требует заголовок X-Admin-Token."""
    if not ADMIN_TOKEN or x_admin_token != ADMIN_TOKEN:
        raise HTTPException(status_code=403, detail="Недоступно: настройте ADMIN_TOKEN и передайте X-Admin-Token")
    leads = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return leads


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def ensure_indexes():
    # Индекс под сортировку списка заявок — без него запрос сканирует всю коллекцию
    await db.leads.create_index([("created_at", -1)])


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
