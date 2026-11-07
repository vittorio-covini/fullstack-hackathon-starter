from typing import Annotated
from fastapi import APIRouter, Depends, Path, Query, Request, Response, status
from src.schemas.item import ErrorResponse, Item, ItemPage, ItemWrite
from src.services.item_service import ItemService

router = APIRouter(prefix="/api/items", tags=["Items"])
NOT_FOUND = {404: {"model": ErrorResponse, "description": "Item not found"}}
ItemId = Annotated[int, Path(gt=0, description="Positive item identifier")]

def get_item_service(request: Request) -> ItemService:
    return request.app.state.item_service

Service = Annotated[ItemService, Depends(get_item_service)]

@router.get("", response_model=ItemPage, summary="List items")
def list_items(service: Service, offset: Annotated[int, Query(ge=0)] = 0,
               limit: Annotated[int, Query(ge=1, le=100)] = 20) -> ItemPage:
    """Return a page of mock items and the total number of records."""
    return service.list(offset, limit)

@router.get("/{item_id}", response_model=Item, responses=NOT_FOUND, summary="Get an item")
def get_item(item_id: ItemId, service: Service) -> Item:
    return service.get(item_id)

@router.post("", response_model=Item, status_code=status.HTTP_201_CREATED, summary="Create an item")
def create_item(payload: ItemWrite, service: Service) -> Item:
    """Create a process-local item. Changes are lost on restart."""
    return service.create(payload)

@router.put("/{item_id}", response_model=Item, responses=NOT_FOUND, summary="Replace an item")
def replace_item(item_id: ItemId, payload: ItemWrite, service: Service) -> Item:
    """Replace an existing item. Omitted description becomes an empty string."""
    return service.replace(item_id, payload)

@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT,
               responses=NOT_FOUND, summary="Delete an item")
def delete_item(item_id: ItemId, service: Service) -> Response:
    service.delete(item_id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)
