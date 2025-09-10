import { Link } from "react-router-dom";


export default function Login() {
    return (
        <div className="login-wrap">
            <div className="login-card">
                <img src="/src/assets/escudo.png" alt="Santa Cruz" className="logo" />
                <h2>Ingreso al Sistema</h2>

                <div className="form-group">
                    <label className="form-label">Correo Electrónico</label>
                    <input type="email" className="form-input" placeholder="correo@ejemplo.com" />
                </div>
                <div className="form-group">
                    <label className="form-label">Cédula de Identidad</label>
                    <input type="text" className="form-input" placeholder="12345678" />
                </div>

                <div className="login-actions">
                    <Link className="btn btn-primary" to="/admin">Entrar como Alcaldía</Link>
                    <Link className="btn btn-ghost" to="/cliente">Entrar como Cliente</Link>
                </div>
            </div>
        </div>
    );
}
