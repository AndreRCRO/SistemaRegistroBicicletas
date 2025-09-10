import { Outlet, useLocation, Link } from "react-router-dom";
import Sidebar from "../common/Sidebar";
import Topbar from "../common/Topbar";

export default function Dashboard() {
    const { pathname } = useLocation();

    return (
        <div className="layout">
            <Sidebar />
            <main className="main">
                <Topbar title="Panel de la Alcaldía" />
                <div className="crumbs">
                    <Link to="/admin">Dashboard</Link>
                    {pathname.includes("/usuarios") && <span> / Usuarios</span>}
                    {pathname.includes("/bicicletas") && <span> / Bicicletas</span>}
                </div>
                <Outlet />
            </main>
        </div>
    );
}
