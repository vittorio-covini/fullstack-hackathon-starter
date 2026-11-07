class ItemNotFoundError(Exception):
    def __init__(self, item_id: int):
        super().__init__(f"Item {item_id} not found")
