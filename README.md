# Mini Login System

Ein kleines Fullstack-Projekt bestehend aus:

- **Frontend:** React + TypeScript  
- **Backend:** FastAPI (Python)  
- **Ziel:** Benutzer können sich einloggen und eine Erfolg- oder Fehlermeldung erhalten.

---

## 🚀 Funktionen

- Login-Formular (Benutzername + Passwort)
- POST-Request an das Backend
- Validierung der Eingaben
- Backend prüft die Zugangsdaten
- Ausgabe einer Erfolgsmeldung oder Fehlermeldung

---

## 🛠️ Technologie-Stack

### Frontend
- React (Vite)
- TypeScript
- CSS

### Backend
- FastAPI
- Pydantic

---

## 📂 Projektstruktur
<img width="467" height="403" alt="image" src="https://github.com/user-attachments/assets/2bea9d2b-fe60-43e3-a09c-ed1a535f9c89" />


---

## ▶️ Start des Projekts

### Backend starten:

```bash
uvicorn main:app --reload

Backend läuft unter:
=> http://127.0.0.1:8000
Frontend läuft unter:
npm install
npm run dev
http://localhost:5173

Login-Testdaten

Benutzername: admin
Passwort: 1234

Tests

Backend-Tests mit pytest:

pytest


