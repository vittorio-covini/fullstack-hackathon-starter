from src.core.exceptions import ItemNotFoundError
from src.repositories.item_repository import ItemRepository
from src.schemas.item import Item, ItemPage, ItemWrite

class ItemService:
    def __init__(self, repository: ItemRepository):
        self.repository = repository

    def list(self, offset: int, limit: int) -> ItemPage:
        items, total = self.repository.list(offset, limit)
        return ItemPage(items=items, total=total, offset=offset, limit=limit)

    def get(self, item_id: int) -> Item:
        item = self.repository.get(item_id)
        if item is None:
            raise ItemNotFoundError(item_id)
        return item

    def create(self, payload: ItemWrite) -> Item:
        return self.repository.create(payload)

    def replace(self, item_id: int, payload: ItemWrite) -> Item:
        item = self.repository.replace(item_id, payload)
        if item is None:
            raise ItemNotFoundError(item_id)
        return item

    def delete(self, item_id: int) -> None:
        if not self.repository.delete(item_id):
            raise ItemNotFoundError(item_id)
