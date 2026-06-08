from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

load_dotenv()

from routers import celebra, photos, contributors

app = FastAPI(
    title="CÉLÉBRA API",
    description="Backend pour CÉLÉBRA — Offre une expérience, pas juste un message.",
    version="1.0.0"
)

# CORS — autoriser le frontend React
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",        # Dev local
        os.environ.get("APP_URL", "*")  # Production
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Inclusion des routes
app.include_router(celebra.router)
app.include_router(photos.router)
app.include_router(contributors.router)


@app.get("/")
async def root():
    return {
        "app": "CÉLÉBRA API",
        "status": "running",
        "message": "Offre une expérience, pas juste un message."
    }


@app.get("/health")
async def health():
    return {"status": "ok"}