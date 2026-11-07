from pydantic import BaseModel, ConfigDict, Field

class ItemWrite(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")
    name: str = Field(min_length=1, max_length=100, examples=["Example item"])
    description: str = Field(default="", max_length=1000)

class Item(ItemWrite):
    id: int

class ItemPage(BaseModel):
    items: list[Item]
    total: int
    offset: int
    limit: int

class ErrorResponse(BaseModel):
    detail: str
