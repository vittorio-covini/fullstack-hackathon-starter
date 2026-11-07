from contextlib import asynccontextmanager
from pathlib import Path
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from src.controllers import health, items
from src.core.config import get_settings
from src.core.exceptions import ItemNotFoundError
from src.repositories.item_repository import ItemRepository
from src.services.item_service import ItemService


def create_app() -> FastAPI:
    settings = get_settings()

    @asynccontextmanager
    async def lifespan(app: FastAPI):
        fixture = Path(__file__).parent / "mock_data" / "items.json"
        app.state.item_service = ItemService(ItemRepository(fixture))
        yield

    app = FastAPI(
        title=settings.app_name,
        version="0.1.0",
        description="Backend skeleton with in-memory CRUD. Data resets on restart.",
        openapi_tags=[
            {"name": "Health", "description": "Backend availability."},
            {"name": "Items", "description": "Example CRUD resource backed by mock data."},
        ],
        lifespan=lifespan,
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.exception_handler(ItemNotFoundError)
    async def item_not_found_handler(request: Request, exc: ItemNotFoundError):
        return JSONResponse(status_code=404, content={"detail": str(exc)})

    app.include_router(health.router)
    app.include_router(items.router)
    return app


app = create_app()
