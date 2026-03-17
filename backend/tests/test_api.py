from fastapi.testclient import TestClient
from backend.src.main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy", "service": "lumina-skincare-api"}

def test_get_products():
    response = client.get("/api/v1/products/")
    assert response.status_code == 200
    assert len(response.json()) > 0

def test_search_products():
    response = client.get("/api/v1/products/search?q=Serum")
    assert response.status_code == 200
    assert any("Serum" in p["name"] for p in response.json())

def test_cart_operations():
    # Get initial cart
    response = client.get("/api/v1/cart/")
    assert response.status_code == 200
    
    # Add item
    response = client.post("/api/v1/cart/add", json={
        "product_id": "1",
        "quantity": 2,
        "price": 45.0
    })
    assert response.status_code == 200
    assert response.json()["cart"]["total_price"] == 90.0
