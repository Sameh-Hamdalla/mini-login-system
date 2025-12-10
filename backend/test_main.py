import fastapi

from fastapi.testclient import TestClient
from main import app

client = TestClient(app)  # type: ignore


def test_login_success():

    response = client.post("/login", json={"username": "admin", "password": "1234"})

    assert response.status_code == 200
    assert response.json() == {"message": "Login successful"}


def test_login_failure():

    response = client.post("/login", json={"username": "user", "password": "false"})

    assert response.status_code == 200
    assert response.json() == {"message": "Invalid username or password"}
