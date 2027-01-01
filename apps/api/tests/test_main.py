from fastapi.testclient import TestClient
from app.main import app
client=TestClient(app)

def test_health():
    response=client.get("/api/v1/health")
    assert response.status_code==200
    assert response.json()["service"]=="lingura-api"

def test_german_course_has_a0_through_c2():
    response=client.get("/api/v1/courses/german/levels")
    assert response.status_code==200
    levels=response.json()
    assert [level["id"] for level in levels]==["a0","a1","a2","b1","b2","c1","c2"]
    assert levels[0]["status"]=="in_progress"
