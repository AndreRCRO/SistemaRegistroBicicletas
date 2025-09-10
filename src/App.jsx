
import './App.css'
import "./styles.css"

import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./components/Admin/Dashboard";
import Users from "./components/Admin/Users";
import Bikes from "./components/Admin/Bikes";
import ClientHome from "./components/Client/ClientHome";

export default function App() {
    return (
        <Routes>
            {/* Ruta raíz → Login */}
            <Route path="/" element={<Login />} />

            {/* Lado Alcaldía */}
            <Route path="/admin" element={<Dashboard />}>
                <Route path="usuarios" element={<Users />} />
                <Route path="bicicletas" element={<Bikes />} />
            </Route>

            {/* Lado Cliente */}
            <Route path="/cliente" element={<ClientHome />} />

            {/* Fallback → redirige al login */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
