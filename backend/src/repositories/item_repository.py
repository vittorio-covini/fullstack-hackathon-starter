import json
from pathlib import Path
from threading import RLock
from src.schemas.item import Item, ItemWrite

class ItemRepository:
    """Process-local mock store, reset on application startup."""
    def __init__(self, fixture_path: Path):
        records = json.loads(fixture_path.read_text(encoding="utf-8"))
        self._items = {item.id: item for item in map(Item.model_validate, records)}
        self._next_id = max(self._items, default=0) + 1
        self._lock = RLock()

    def list(self, offset: int, limit: int) -> tuple[list[Item], int]:
        with self._lock:
            items = list(self._items.values())
            return [i.model_copy(deep=True) for i in items[offset:offset + limit]], len(items)

    def get(self, item_id: int) -> Item | None:
        with self._lock:
            item = self._items.get(item_id)
            return item.model_copy(deep=True) if item else None

    def create(self, payload: ItemWrite) -> Item:
        with self._lock:
            item = Item(id=self._next_id, **payload.model_dump())
            self._items[item.id] = item
            self._next_id += 1
            return item.model_copy(deep=True)

    def replace(self, item_id: int, payload: ItemWrite) -> Item | None:
        with self._lock:
            if item_id not in self._items:
                return None
            item = Item(id=item_id, **payload.model_dump())
            self._items[item_id] = item
            return item.model_copy(deep=True)

    def delete(self, item_id: int) -> bool:
        with self._lock:
            return self._items.pop(item_id, None) is not None
