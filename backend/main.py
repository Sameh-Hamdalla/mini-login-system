from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()


class LoginData(BaseModel):

    username: str
    password: str  # Im Backend speichern oder prüfen wir Passwörter niemals als Zahlen.


@app.get("/")
def home():
    return {"Message": "Hello from Backend!"}


@app.post("/login")
def login(data: LoginData):

    if data.username == "admin" and data.password == "1234":
        return {"message": "Login successful"}

    return {"message": "Invalid username or password"}
