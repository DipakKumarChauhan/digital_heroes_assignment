from fastapi import APIRouter
from typing import Dict

router = APIRouter()

@router.get("/health", tags=["Health"])
async def health_check() -> Dict[str, str]:
    """
    Returns the status of the API service.
    """
    return {"status": "healthy", "service": "lumina-skincare-api"}
