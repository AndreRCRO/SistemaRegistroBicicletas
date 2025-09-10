
export default function Topbar({ title = "Panel" }) {
    return (
        <header className="topbar">
            <div className="topbar-left">
                <img src="/src/assets/escudo.png" alt="Logo" className="logo" />
                <h1>{title}</h1>
            </div>
            <div className="topbar-right">
                <div className="user-block">
                    <div className="avatar-circle">A</div>
                    <div>
                        <div className="user-name">Alcaldía</div>
                        <div className="user-role">Administrador</div>
                    </div>
                </div>
            </div>
        </header>
    );
}