/**
 * Login-Komponente
 *
 * Diese Komponente stellt ein komplettes Login-Formular dar, das:
 *  - den Benutzernamen speichert (State)
 *  - das Passwort speichert (State)
 *  - eine Nachricht vom Backend anzeigen kann (State)
 *  - die eingegebenen Daten per POST an das Backend sendet
 *  - die Antwort vom Server anzeigt („Login successful“ oder Fehlermeldung)
 */

import { useState } from "react";
import "./login.css";
export default function Login() {
  /**
   * @state username
   * Speichert den Benutzernamen, den der User in das Eingabefeld schreibt.
   * React rendert die Komponente neu, wenn sich der Wert ändert.
   */
  const [username, setUsername] = useState("");

  /**
   * @state password
   * Speichert das Passwort des Benutzers.
   * Auch dies ist ein kontrollierter State, damit React immer weiß,
   * welcher Wert im Input-Feld steht.
   */
  const [password, setPassword] = useState("");

  /**
   * @state message
   * Speichert die Rückmeldung des Backends, z. B.:
   *   - "Login successful"
   *   - "Invalid username or password"
   * Die Nachricht wird unter dem Formular angezeigt.
   */
  const [message, setMessage] = useState("");

  /**
   * handleSubmit
   *
   * Wird ausgeführt, wenn das Formular abgesendet wird.
   *
   * @param {React.FormEvent} e – Das Submit-Event des Formulars.
   *
   * Aufgaben dieser Funktion:
   *  1) preventDefault() aufrufen, um einen Seiten-Reload zu verhindern
   *  2) Debug-Ausgabe der eingegebenen Werte
   *  3) Die Login-Daten an das Backend schicken (HTTP POST)
   *  4) Die Antwort des Backends auslesen und im State `message` speichern
   *
   * Diese Funktion ist „async“, weil fetch() eine asynchrone Operation ist.
   */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); // Verhindert, dass die Seite neu lädt

    console.log("Benutzername:", username);
    console.log("Passwort:", password);

    // Sendet Login-Daten im JSON-Format an das Backend
    const response = await fetch("http://127.0.0.1:8000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: username,
        password: password,
      }),
    });

    // Antwort vom Backend auslesen
    const data = await response.json();

    // Nachricht vom Backend im State speichern
    setMessage(data.message);
  }

  /**
   * JSX-Return:
   * Stellt das sichtbare Login-Formular dar.
   *
   * - <form> nutzt onSubmit={handleSubmit}, um die Eingaben zu verarbeiten.
   * - <input> Felder sind kontrollierte Komponenten: 
   *     value={state} + onChange={setState()}
   * - Die Backend-Antwort wird im <p>{message}</p> angezeigt.
   */
  return (
    <div className="login-page">
        <div className="login-card">
            <h1 className="login-title">Login</h1>
            <p className="login-subtitle">Bitte geben Sie Ihre Anmeldedaten ein:</p>

            <form className="login-form" onSubmit={handleSubmit}>
                <div className="login-row">
                <label className="form-label">Benutzername:</label>

                {/* Eingabefeld für Benutzername – kontrollierte Komponente */}
                <input
                    className="form-input"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                </div>

                <div className="login-row">
                <label className="form-label">Passwort:</label>

                {/* Eingabefeld für Passwort – kontrollierte Komponente */}
                <input
                    className="form-input"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                </div>

                <button className="login-button" type="submit">Anmelden</button>
            </form>

            {/* Hier wird die Backend-Antwort angezeigt */}
            <p className="login-message">{message}</p>
            </div>
        </div>
        
  );
}
