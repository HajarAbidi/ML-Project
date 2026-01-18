from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"

def test_upload_png():
    # Assure-toi d'avoir une image de test dans uploads/test.png
    with open("uploads/d.png", "rb") as f:
        r = client.post("/upload/", files={"file": ("d.png", f, "image/png")})
    assert r.status_code == 200
    data = r.json()
    assert "id" in data
    assert "ocr_text" in data
    assert "document_type" in data
    assert "status" in data
    assert data["filename"] == "d.png"