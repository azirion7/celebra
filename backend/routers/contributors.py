from fastapi import APIRouter, HTTPException
from models.schemas import ContributorCreate, ContributorResponse
from services.supabase_client import supabase

router = APIRouter(prefix="/api/contributors", tags=["contributors"])


@router.post("/{link_id}/add", response_model=ContributorResponse)
async def add_contributor(link_id: str, data: ContributorCreate):
    """
    Un ami ajoute son message via le lien contributeur.
    Limite : 3 contributeurs en version gratuite.
    """
    # Récupérer la célébra
    celebra = supabase.table("celebras")\
        .select("id, person_name")\
        .eq("link_id", link_id)\
        .single()\
        .execute()

    if not celebra.data:
        raise HTTPException(status_code=404,
                            detail="Célébra non trouvée")

    celebra_id = celebra.data["id"]

    # Vérifier la limite (3 max en gratuit)
    existing = supabase.table("contributors")\
        .select("id")\
        .eq("celebra_id", celebra_id)\
        .execute()

    if len(existing.data) >= 3:
        raise HTTPException(
            status_code=400,
            detail="Maximum 3 contributeurs en version gratuite"
        )

    # Ajouter le message
    supabase.table("contributors").insert({
        "celebra_id": celebra_id,
        "contributor_name": data.contributor_name,
        "message": data.message
    }).execute()

    return ContributorResponse(
        success=True,
        message=f"Ton message pour {celebra.data['person_name']} a été ajouté !"
    )


@router.get("/{link_id}/info")
async def get_contributor_page_info(link_id: str):
    """
    Retourne les infos nécessaires pour la page contributeur.
    (Prénom de la personne fêtée, thème)
    """
    celebra = supabase.table("celebras")\
        .select("person_name, occasion, theme")\
        .eq("link_id", link_id)\
        .single()\
        .execute()

    if not celebra.data:
        raise HTTPException(status_code=404,
                            detail="Célébra non trouvée")

    return celebra.data