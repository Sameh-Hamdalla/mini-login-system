"""
Backend für ein einfaches Login-System.

Dieses Backend dient als Lernbeispiel und stellt zwei Endpunkte bereit:

1. GET "/"
   - Gibt eine einfache Nachricht zurück, um zu testen, ob das Backend läuft.

2. POST "/login"
   - Empfängt Benutzernamen und Passwort.
   - Überprüft die Zugangsdaten (hier nur eine einfache Demo-Validierung).
   - Gibt eine Erfolgsmeldung oder eine Fehlermeldung zurück.

Die Datenvalidierung erfolgt über Pydantic-Modelle.
"""

from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

# -----------------------------------------------------------------------------
# Hauptapplikation
# -----------------------------------------------------------------------------

app = FastAPI(
    title="Login API",
    description="Ein sehr einfaches Backend für Login-Übungen",
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # erlaubt alle Frontends
    allow_credentials=True,
    allow_methods=["*"],  # erlaubt alle HTTP-Methoden (POST, OPTIONS, etc.)
    allow_headers=["*"],  # erlaubt alle Header
)

# -----------------------------------------------------------------------------
# Datenmodell: LoginData
# -----------------------------------------------------------------------------


class LoginData(BaseModel):
    """
    Repräsentiert die Daten, die ein Benutzer beim Login eingibt.

    Attribute:
        username (str): Der Benutzername des Users.
        password (str): Das Passwort des Users (als String dargestellt).
                        Hinweis: Passwörter werden im Backend *immer*
                        als Strings behandelt, niemals als Zahlen.
    """

    username: str
    password: str


# -----------------------------------------------------------------------------
# GET-Endpunkt: Home
# -----------------------------------------------------------------------------


@app.get("/")
def home():
    """
    GET /
    Liefert eine einfache Nachricht zurück.

    Dieser Endpunkt dient als Funktionsprüfung:
    Wenn diese Route im Browser erreichbar ist,
    läuft das Backend korrekt.

    Returns:
        dict: Eine Nachricht, die bestätigt, dass das Backend aktiv ist.
    """
    return {"Message": "Hello from Backend!"}


# -----------------------------------------------------------------------------
# POST-Endpunkt: Login
# -----------------------------------------------------------------------------


@app.post("/login")
def login(data: LoginData):
    """
    POST /login
    Verarbeitet Login-Daten und prüft den Benutzerzugriff.

    Ablauf:
    1. FastAPI wandelt automatisch den JSON-Body in ein LoginData-Objekt um.
    2. Wir prüfen die Zugangsdaten gegen feste Beispielwerte ("admin", "1234").
    3. Abhängig vom Ergebnis wird eine passende Nachricht zurückgegeben.

    Parameter:
        data (LoginData): Vom Client gesendete JSON-Daten,
                          bestehend aus username und password.

    Returns:
        dict: Ein Wörterbuch mit einer Nachricht.
              - {"message": "Login successful"} bei korrekten Daten
              - {"message": "Invalid username or password"} bei Fehlern
    """

    # Demo-Passwortprüfung (in echten Projekten niemals so!)
    if data.username == "admin" and data.password == "1234":
        return {
            "message": "Login successful"
        }  # return erzeugt immer HTTP-Status 200 OK

    return {"message": "Invalid username or password"}
