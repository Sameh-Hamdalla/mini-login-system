//Login-Komponente
export default function Login() {
  return (
    <div>
        <h1>Login</h1>
            <form>
                <div>
                    <label>Benutzername:</label>
                    <input type="email"/>
                </div>
                <div>
                    <label>Passwort:</label>
                    <input type="password"/>
                </div>
                <button type="submit">Anmelden</button>
            </form>
        <p> Bitte geben Sie Ihre Anmeldedaten ein.</p>
    </div>
  );
}