from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/api", tags=["Health"])

class HealthResponse(BaseModel):
    status: str
    message: str

@router.get("/health", response_model=HealthResponse, summary="Check backend availability")
def health_check() -> HealthResponse:
    return HealthResponse(status="ok", message="Backend connected")
