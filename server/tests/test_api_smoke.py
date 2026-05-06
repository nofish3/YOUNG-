from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_healthz():
    response = client.get("/healthz")
    assert response.status_code == 200
    assert response.json()["code"] == 0


def test_login_and_home_summary():
    login = client.post("/api/v1/auth/login", json={"nickname": "测试用户"})
    assert login.status_code == 200
    token = login.json()["data"]["access_token"]

    resp = client.get("/api/v1/dashboard/home-summary", headers={"Authorization": f"Bearer {token}"})
    assert resp.status_code == 200
    assert resp.json()["code"] == 0
    assert "today_recommendations" in resp.json()["data"]
