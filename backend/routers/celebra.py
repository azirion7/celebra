import uuid
import re
from fastapi import APIRouter, HTTPException
from models.schemas import (
    CelebraCreate, CelebraCreateResponse,
    CelebraOut, PromiseUpdate
)
from services.supabase_client import supabase
from services.email_service import send_celebra_confirmation
import os

router = APIRouter(prefix="/api/celebra", tags=["celebra"])

APP_URL = os.environ.get("APP_URL", "http://localhost:5173")


def generate_link_id(person_name: str, occasion: str) -> str:
    """
    Génère un identifiant unique lisible.
    Ex: sarah-anniversaire-a3f2
    """
    # Nettoyer le prénom
    name_clean = re.sub(r'[^a-zA-Z]', '', person_name.lower())[:10]
    occasion_clean = re.sub(r'[^a-zA-Z]', '', occasion.lower())[:12]
    # Ajouter un suffixe unique court
    suffix = str(uuid.uuid4())[:4]
    return f"{name_clean}-{occasion_clean}-{suffix}"


@router.post("/create", response_model=CelebraCreateResponse)
async def create_celebra(data: CelebraCreate):
    """
    Crée une nouvelle célébra et retourne les deux liens.
    """
    # Générer l'identifiant unique
    link_id = generate_link_id(data.person_name, data.occasion)

    # Insérer dans Supabase
    result = supabase.table("celebras").insert({
        "link_id": link_id,
        "creator_email": data.creator_email,
        "person_name": data.person_name,
        "occasion": data.occasion,
        "age_label": data.age_label,
        "theme": data.theme,
        "qualities": data.qualities,
        "message": data.message,
        "promise_text": data.promise_text,
    }).execute()

    if not result.data:
        raise HTTPException(status_code=500,
                            detail="Erreur lors de la création")

    # Construire les URLs
    celebra_url = f"{APP_URL}/p/{link_id}"
    contributor_url = f"{APP_URL}/contribuer/{link_id}"

    # Envoyer l'email de confirmation
    try:
        send_celebra_confirmation(
            creator_email=data.creator_email,
            person_name=data.person_name,
            celebra_url=celebra_url,
            contributor_url=contributor_url
        )
    except Exception:
        # L'email échoue → on ne bloque pas la création
        pass

    return CelebraCreateResponse(
        success=True,
        link_id=link_id,
        celebra_url=celebra_url,
        contributor_url=contributor_url,
        message=f"Célébra pour {data.person_name} créée avec succès !"
    )


@router.get("/{link_id}", response_model=CelebraOut)
async def get_celebra(link_id: str):
    """
    Récupère une célébra complète avec ses photos et contributeurs.
    """
    # Récupérer la célébra
    result = supabase.table("celebras")\
        .select("*")\
        .eq("link_id", link_id)\
        .single()\
        .execute()

    if not result.data:
        raise HTTPException(status_code=404,
                            detail="Célébra non trouvée")

    celebra = result.data

    # Récupérer les photos
    photos_result = supabase.table("celebra_photos")\
        .select("*")\
        .eq("celebra_id", celebra["id"])\
        .order("order_index")\
        .execute()

    # Récupérer les contributeurs
    contributors_result = supabase.table("contributors")\
        .select("*")\
        .eq("celebra_id", celebra["id"])\
        .order("created_at")\
        .execute()

    return CelebraOut(
        id=celebra["id"],
        link_id=celebra["link_id"],
        person_name=celebra["person_name"],
        occasion=celebra["occasion"],
        age_label=celebra.get("age_label"),
        theme=celebra["theme"],
        qualities=celebra.get("qualities", []),
        message=celebra.get("message"),
        promise_text=celebra.get("promise_text"),
        photos=photos_result.data or [],
        contributors=contributors_result.data or [],
        created_at=celebra["created_at"]
    )


@router.put("/{link_id}/promise")
async def update_promise(link_id: str, data: PromiseUpdate):
    """
    La personne fêtée sauvegarde sa promesse de l'année.
    """
    # Récupérer d'abord l'id
    celebra = supabase.table("celebras")\
        .select("id")\
        .eq("link_id", link_id)\
        .single()\
        .execute()

    if not celebra.data:
        raise HTTPException(status_code=404,
                            detail="Célébra non trouvée")

    supabase.table("celebras")\
        .update({"promise_text": data.promise_text})\
        .eq("id", celebra.data["id"])\
        .execute()

    return {"success": True, "message": "Promesse sauvegardée"}