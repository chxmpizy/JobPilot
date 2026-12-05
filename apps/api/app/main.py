from fastapi import FastAPI
from app.routers.applications import router as applications_router

app = FastAPI(title="JobPilot API", version="0.1.0")
app.include_router(applications_router)

@app.get("/health")
async def health() -> dict[str, str]:
    """Liveness check used by Docker, Kubernetes and uptime monitors."""
    return {"status": "ok"}
