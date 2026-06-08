from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# ── Création d'une célébra ──────────────────────────────────

class CelebraCreate(BaseModel):
    creator_email: str
    person_name: str
    occasion: str
    age_label: Optional[str] = None
    theme: str = "royal"
    qualities: List[str] = []
    message: Optional[str] = None
    promise_text: Optional[str] = None

# ── Réponse après création ──────────────────────────────────

class CelebraCreateResponse(BaseModel):
    success: bool
    link_id: str
    celebra_url: str
    contributor_url: str
    message: str

# ── Célébra complète (pour l'expérience) ───────────────────

class PhotoOut(BaseModel):
    id: str
    url: str
    caption: Optional[str]
    order_index: int

class ContributorOut(BaseModel):
    id: str
    contributor_name: str
    message: str
    created_at: datetime

class CelebraOut(BaseModel):
    id: str
    link_id: str
    person_name: str
    occasion: str
    age_label: Optional[str]
    theme: str
    qualities: List[str]
    message: Optional[str]
    promise_text: Optional[str]
    photos: List[PhotoOut] = []
    contributors: List[ContributorOut] = []
    created_at: datetime

# ── Ajout d'un contributeur ─────────────────────────────────

class ContributorCreate(BaseModel):
    contributor_name: str
    message: str

class ContributorResponse(BaseModel):
    success: bool
    message: str

# ── Promesse ────────────────────────────────────────────────

class PromiseUpdate(BaseModel):
    promise_text: str