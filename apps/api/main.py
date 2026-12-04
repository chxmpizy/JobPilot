from fastapi import FastAPI

app = FastAPI(title="JobPilot API", version="0.1.0")


@app.get("/health")
async def health() -> dict[str, str]:
    """Liveness check used by Docker, Kubernetes and uptime monitors."""
    return {"status": "ok"}
