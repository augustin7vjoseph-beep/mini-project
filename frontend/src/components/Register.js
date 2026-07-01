import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Register({ SetToken, SetRole }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(
                "/api/posts/register",
                { name, email, password },
                { headers: { "Content-Type": "application/json" } }
            );
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", res.data.role);
            localStorage.setItem("name", res.data.name || "");

            SetToken(res.data.token);
            SetRole(res.data.role);
            navigate("/");
        } catch (error) {
            alert(error.response?.data?.msg || "Registration failed");
        }
    };

    return (
        <div style={{ 
            padding: "40px", 
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            width: "100%",
            maxWidth: "400px"
        }}>
            <h2>Register</h2>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <input id="name" name="name" type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ddd", fontSize: "14px" }} />
                <input id="email" name="email" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ddd", fontSize: "14px" }} />
                <input id="password" name="password" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="new-password" style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ddd", fontSize: "14px" }} />
                <button type="submit" style={{ padding: "10px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "16px", fontWeight: "bold" }}>Register</button>
            </form>
            <p style={{ textAlign: "center", marginTop: "15px" }}>Already have an account? <Link to="/login" style={{ color: "#007bff", textDecoration: "none" }}>Login</Link></p>
        </div>
    );
}
