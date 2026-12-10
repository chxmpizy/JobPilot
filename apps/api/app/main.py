from fastapi import FastAPI
from app.routers.applications import router as applications_router

from fastapi.middleware.cors import CORSMiddleware
from app.routers.auth import router as auth_router

app = FastAPI(title="JobPilot API", version="0.1.0")

origins = [
    "http://localhost",
    "http://localhost:3000",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(applications_router)
app.include_router(auth_router)

@app.get("/health")
async def health() -> dict[str, str]:
    """Liveness check used by Docker, Kubernetes and uptime monitors."""
    return {"status": "ok"}
