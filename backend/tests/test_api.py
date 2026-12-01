from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

def test_upload_rejects_non_pdf():
    response = client.post("/api/analyze", files={"file":("notes.txt",b"not pdf","text/plain")}, data={"job_description":"This job description is long enough for the minimum validation threshold."})
    assert response.status_code == 400
