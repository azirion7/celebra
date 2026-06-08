from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from services.supabase_client import supabase
from services.storage import upload_photo

router = APIRouter(prefix="/api/photos", tags=["photos"])

ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp"}
MAX_SIZE = 5 * 1024 * 1024  # 5MB


@router.post("/{link_id}/upload")
async def upload_celebra_photo(
    link_id: str,
    file: UploadFile = File(...),
    caption: str = Form(default=""),
    order_index: int = Form(default=0)
):
    """
    Upload une photo pour une célébra.
    Limite : 5 photos max en version gratuite.
    """
    # Vérifier le type de fichier
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Format accepté : JPG, PNG, WebP uniquement"
        )

    # Récupérer la célébra
    celebra = supabase.table("celebras")\
        .select("id")\
        .eq("link_id", link_id)\
        .single()\
        .execute()

    if not celebra.data:
        raise HTTPException(status_code=404,
                            detail="Célébra non trouvée")

    celebra_id = celebra.data["id"]

    # Vérifier la limite de photos (5 max en gratuit)
    existing = supabase.table("celebra_photos")\
        .select("id")\
        .eq("celebra_id", celebra_id)\
        .execute()

    if len(existing.data) >= 5:
        raise HTTPException(
            status_code=400,
            detail="Maximum 5 photos en version gratuite"
        )

    # Upload dans Supabase Storage
    photo_url = await upload_photo(file, celebra_id)

    # Sauvegarder en base
    supabase.table("celebra_photos").insert({
        "celebra_id": celebra_id,
        "url": photo_url,
        "caption": caption,
        "order_index": order_index
    }).execute()

    return {"success": True, "url": photo_url}