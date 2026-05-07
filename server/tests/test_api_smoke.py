import os
import tempfile

from fastapi.testclient import TestClient

# Force tests to use an isolated SQLite DB file to avoid locking/corruption
# from local dev database.
test_db_path = os.path.join(tempfile.gettempdir(), "young_test.db").replace("\\", "/")
os.environ["DATABASE_URL"] = f"sqlite:///{test_db_path}"

from app.db import models
from app.db.session import engine
from app.main import app

# Ensure all tables are created before API smoke tests run.
models.Base.metadata.create_all(bind=engine)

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


def test_meditation_auth_and_session_flow():
    login = client.post("/api/v1/auth/login", json={"nickname": "测试用户"})
    token = login.json()["data"]["access_token"]

    scenes = client.get("/api/v1/meditation/scenes", headers={"Authorization": f"Bearer {token}"})
    assert scenes.status_code == 200
    assert len(scenes.json()["data"]) == 3

    start = client.post(
        "/api/v1/meditation/session/start",
        headers={"Authorization": f"Bearer {token}"},
        json={"scene": "forest", "duration_minutes": 10},
    )
    assert start.status_code == 200
    assert start.json()["data"]["started"] is True

    end = client.post(
        "/api/v1/meditation/session/end",
        headers={"Authorization": f"Bearer {token}"},
        json={"scene": "forest", "duration_minutes": 10},
    )
    assert end.status_code == 200
    assert end.json()["data"]["ended"] is True
