from uuid import uuid4

from fastapi.testclient import TestClient

from app.main import app


def unique_email():
    return f"user_{uuid4().hex[:12]}@example.com"


def test_complete_authentication_flow():
    email = unique_email()
    password = "DayverseTest@2026"

    with TestClient(app) as client:
        # Registration
        register = client.post(
            "/api/v1/auth/register",
            json={"email": email, "password": password},
        )
        assert register.status_code == 201
        assert register.json()["email"] == email
        assert "hashed_password" not in register.json()

        # Duplicate registration
        duplicate = client.post(
            "/api/v1/auth/register",
            json={"email": email, "password": password},
        )
        assert duplicate.status_code == 409

        # Login
        login = client.post(
            "/api/v1/auth/login",
            json={"email": email, "password": password},
        )
        assert login.status_code == 200

        token = login.json()["access_token"]
        assert token
        assert login.json()["token_type"] == "bearer"

        # Protected profile
        profile = client.get(
            "/api/v1/users/me",
            headers={"Authorization": f"Bearer {token}"},
        )
        assert profile.status_code == 200
        assert profile.json()["email"] == email

        # Invalid password
        wrong_login = client.post(
            "/api/v1/auth/login",
            json={"email": email, "password": "WrongPassword@123"},
        )
        assert wrong_login.status_code == 401

        # Missing token
        unauthorized = client.get("/api/v1/users/me")
        assert unauthorized.status_code == 401


def test_registration_rejects_short_password():
    with TestClient(app) as client:
        response = client.post(
            "/api/v1/auth/register",
            json={
                "email": unique_email(),
                "password": "short",
            },
        )
        assert response.status_code == 422
