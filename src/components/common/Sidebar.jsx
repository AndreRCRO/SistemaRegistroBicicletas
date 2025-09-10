import { NavLink } from "react-router-dom";


export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-head">
                <div className="avatar-circle">A</div>
                <div className="meta">
                    <h2>Alcaldía</h2>
                    <p>Dashboard</p>
                </div>
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/admin/usuarios" className="side-item">
                    <span className="icon">👥</span>
                    <span className="label">Usuarios / Clientes</span>
                </NavLink>

                <NavLink to="/admin/bicicletas" className="side-item">
                    <span className="icon">🚲</span>
                    <span className="label">Bicicletas</span>
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <img src="/src/assets/escudo.png" alt="Logo" className="logo" />
            </div>
        </aside>
    );
}