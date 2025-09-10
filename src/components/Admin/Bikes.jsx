export default function Bikes() {
    return (
        <div className="content-area">
            <div className="content-card">
                <h2>Bicicletas</h2>

                <div className="table-container">
                    <div className="table-header">
                        <div className="table-grid" style={{gridTemplateColumns: '80px 1fr 200px'}}>
                            <div>ID</div>
                            <div>Tipo</div>
                            <div>Nro Serie</div>
                        </div>
                    </div>
                    {[1,2,3,4].map(i => (
                        <div key={i} className="table-grid" style={{gridTemplateColumns: '80px 1fr 200px'}}>
                            <div className="table-cell skeleton w-40"></div>
                            <div className="table-cell skeleton w-70"></div>
                            <div className="table-cell skeleton w-100"></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}