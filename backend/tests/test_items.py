import pytest
from fastapi.testclient import TestClient
from src.main import create_app

@pytest.fixture
def client():
    with TestClient(create_app()) as client:
        yield client

def test_health_and_openapi(client):
    assert client.get("/api/health").json()["status"] == "ok"
    schema = client.get("/openapi.json").json()
    assert set(schema["paths"]["/api/items/{item_id}"]) == {"get", "put", "delete"}
    assert schema["paths"]["/api/items"]["post"]["tags"] == ["Items"]
    assert client.get("/docs").status_code == 200

def test_list_pagination(client):
    page = client.get("/api/items?offset=1&limit=1").json()
    assert page["total"] == 2
    assert page["offset"] == 1
    assert page["limit"] == 1
    assert [item["id"] for item in page["items"]] == [2]

def test_crud_lifecycle(client):
    response = client.post("/api/items", json={"name": " New ", "description": "Test"})
    assert response.status_code == 201
    item = response.json()
    assert item["name"] == "New"
    url = f"/api/items/{item['id']}"
    assert client.get(url).json() == item
    response = client.put(url, json={"name": "Updated"})
    assert response.status_code == 200
    assert response.json() == {"id": item["id"], "name": "Updated", "description": ""}
    response = client.delete(url)
    assert response.status_code == 204
    assert response.content == b""
    assert client.get(url).status_code == 404
    # Deleted IDs are not reused.
    assert client.post("/api/items", json={"name": "Another"}).json()["id"] > item["id"]

@pytest.mark.parametrize("method", ["get", "put", "delete"])
def test_missing_item(client, method):
    kwargs = {"json": {"name": "Missing"}} if method == "put" else {}
    response = getattr(client, method)("/api/items/999", **kwargs)
    assert response.status_code == 404
    assert response.json() == {"detail": "Item 999 not found"}

@pytest.mark.parametrize("payload", [{}, {"name": " "}, {"name": "x" * 101},
                                     {"name": "Valid", "unknown": True}])
def test_invalid_payload(client, payload):
    assert client.post("/api/items", json=payload).status_code == 422
    assert client.put("/api/items/1", json=payload).status_code == 422

@pytest.mark.parametrize("url", ["/api/items?offset=-1", "/api/items?limit=0",
                                 "/api/items?limit=101", "/api/items/0", "/api/items/no-id"])
def test_invalid_parameters(client, url):
    assert client.get(url).status_code == 422

def test_store_resets_for_new_app(client):
    client.delete("/api/items/1")
    with TestClient(create_app()) as other:
        assert other.get("/api/items/1").status_code == 200

def test_cors(client):
    response = client.options("/api/items", headers={
        "Origin": "http://localhost:3000", "Access-Control-Request-Method": "POST"})
    assert response.headers["access-control-allow-origin"] == "http://localhost:3000"
