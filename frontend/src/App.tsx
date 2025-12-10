/**
 * App-Komponente
 *
 * Dies ist der Einstiegspunkt der gesamten React-Anwendung.
 * Alles, was hier im JSX zurückgegeben wird, erscheint direkt im Browser.
 *
 * Die App-Komponente lädt die Login-Komponente und zeigt sie an.
 * Dadurch wird die Login-Seite zur Startseite der Anwendung.
 */

import Login from "./Login";
import {  } from "./login.css";

/**
 * App
 *
 * Die Hauptkomponente der Anwendung.
 * React rendert immer diese Komponente zuerst.
 *
 * @returns JSX – Die sichtbare Benutzeroberfläche der App.
 */
export default function App() {
  return (
    <div>
      {/* Einbetten der Login-Komponente */}
      <Login />
    </div>
  );
}
