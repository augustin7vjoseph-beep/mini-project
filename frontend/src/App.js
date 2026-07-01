import React,{useState} from "react";
import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Admin from "./components/Admin";
import Developer from "./components/Developer";
import Client from "./components/Client";

function App() {
    const [token, setToken] = useState(localStorage.getItem("token") || null);
    const [role, setRole] = useState(localStorage.getItem("role") || null);
    
    const handleLogout = () => {
        setToken(null);
        setRole(null);
    };

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login SetToken={setToken} SetRole={setRole} />} />
                <Route path="/register" element={<Register SetToken={setToken} SetRole={setRole} />} />
                <Route path="/admin" element={token && role === "admin" ? <Admin logout={handleLogout} /> : <Navigate to="/login" />} />
                <Route path="/developer" element={token && role === "developer" ? <Developer Logout={handleLogout} /> : <Navigate to="/login" />} />
                <Route path="/client" element={token && role === "client" ? <Client Logout={handleLogout} /> : <Navigate to="/login" />} />
                <Route path="/user" element={<Navigate to="/login" />} />

                <Route path="/" element={!token ? <Navigate to="/login" /> : <Navigate to={`/${role}`} />} />
                <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App; 