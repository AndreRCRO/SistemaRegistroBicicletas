export default function Users() {
    return (
        <div className="content-area">
            <div className="content-card">
                <h2>Usuarios / Clientes</h2>

                <div className="table-container">
                    <div className="table-header">
                        <div className="table-grid">
                            <div>ID</div>
                            <div>Nombre</div>
                            <div>CI</div>
                            <div>Correo</div>
                        </div>
                    </div>

                    {[1,2,3].map(i => (
                        <div key={i} className="table-grid">
                            <div className="table-cell skeleton w-40"></div>
                            <div className="table-cell skeleton w-80"></div>
                            <div className="table-cell skeleton w-50"></div>
                            <div className="table-cell skeleton w-120"></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
