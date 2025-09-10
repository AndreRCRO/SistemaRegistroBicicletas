export default function ClientHome() {
    return (
        <div className="client-container">
            <div className="client-header">
                <div className="client-nav">
                    <div className="nav-left">
                        <img src="/src/assets/escudo.png" alt="Santa Cruz" className="logo" />
                        <h1>Sistema de Bicicletas</h1>
                    </div>
                    <div className="nav-right">
                        <div className="user-block">
                            <div className="avatar-circle">C</div>
                            <div>
                                <div className="user-name">Cliente</div>
                                <div className="user-role">Usuario</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <main className="client-main">
                <div className="content-card">
                    <h2>Listado de Bicicletas Disponibles</h2>
                    <p className="text-center" style={{color: 'var(--text-medium)', marginTop: '1rem'}}>
                        Aquí se mostrará el contenido de las bicicletas disponibles
                    </p>
                </div>
            </main>
        </div>
    );
}
