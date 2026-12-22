from uuid import uuid4

from fastapi.testclient import TestClient

from app.main import app


PASSWORD = "DayverseTest@2026"


def create_user(client):
    email = f"task_{uuid4().hex[:12]}@example.com"

    response = client.post(
        "/api/v1/auth/register",
        json={"email": email, "password": PASSWORD},
    )
    assert response.status_code == 201

    login = client.post(
        "/api/v1/auth/login",
        json={"email": email, "password": PASSWORD},
    )
    assert login.status_code == 200

    return {"Authorization": f"Bearer {login.json()['access_token']}"}


def test_task_crud_flow():
    with TestClient(app) as client:
        headers = create_user(client)

        # Create task
        created = client.post(
            "/api/v1/tasks",
            headers=headers,
            json={
                "title": "Complete Python learning",
                "description": "Practice FastAPI",
            },
        )
        assert created.status_code == 201
        task = created.json()
        task_id = task["id"]
        assert task["title"] == "Complete Python learning"
        assert task["is_completed"] is False

        # List tasks
        listed = client.get("/api/v1/tasks", headers=headers)
        assert listed.status_code == 200
        assert any(item["id"] == task_id for item in listed.json())

        # Mark completed
        updated = client.patch(
            f"/api/v1/tasks/{task_id}",
            headers=headers,
            json={"is_completed": True},
        )
        assert updated.status_code == 200
        assert updated.json()["is_completed"] is True

        # Delete task
        deleted = client.delete(
            f"/api/v1/tasks/{task_id}",
            headers=headers,
        )
        assert deleted.status_code == 204

        # Confirm deletion
        remaining = client.get("/api/v1/tasks", headers=headers)
        assert all(item["id"] != task_id for item in remaining.json())


def test_users_cannot_access_other_users_tasks():
    with TestClient(app) as client:
        owner_headers = create_user(client)
        other_headers = create_user(client)

        created = client.post(
            "/api/v1/tasks",
            headers=owner_headers,
            json={"title": "Private task"},
        )
        assert created.status_code == 201
        task_id = created.json()["id"]

        # Other user cannot see the task
        other_tasks = client.get("/api/v1/tasks", headers=other_headers)
        assert other_tasks.status_code == 200
        assert all(item["id"] != task_id for item in other_tasks.json())

        # Other user cannot update the task
        update = client.patch(
            f"/api/v1/tasks/{task_id}",
            headers=other_headers,
            json={"is_completed": True},
        )
        assert update.status_code == 404

        # Other user cannot delete the task
        delete = client.delete(
            f"/api/v1/tasks/{task_id}",
            headers=other_headers,
        )
        assert delete.status_code == 404


def test_tasks_require_authentication():
    with TestClient(app) as client:
        assert client.get("/api/v1/tasks").status_code == 401

        assert client.post(
            "/api/v1/tasks",
            json={"title": "Unauthorized task"},
        ).status_code == 401
