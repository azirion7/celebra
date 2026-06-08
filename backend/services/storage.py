import os
import uuid
from fastapi import UploadFile
from .supabase_client import supabase

BUCKET_NAME = "celebra-photos"

async def upload_photo(file: UploadFile, celebra_id: str) -> str:
    """
    Upload une photo dans Supabase Storage.
    Retourne l'URL publique de la photo.
    """
    # Lire le contenu du fichier
    content = await file.read()

    # Générer un nom unique pour éviter les conflits
    extension = file.filename.split(".")[-1].lower()
    filename = f"{celebra_id}/{uuid.uuid4()}.{extension}"

    # Upload dans Supabase Storage
    supabase.storage.from_(BUCKET_NAME).upload(
        path=filename,
        file=content,
        file_options={"content-type": file.content_type}
    )

    # Construire l'URL publique
    url = supabase.storage.from_(BUCKET_NAME).get_public_url(filename)
    return url