import React, { useEffect, useState } from "react";
import axios from 'axios';

const Admin = ({ logout }) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("client");

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [assignedUser, setAssignedUser] = useState("");


    const handleTaskSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/api/posts/tasks", {
                title,
                description: content,
                assignedTo: assignedUser
            });
            alert("Post created successfully");
            setTitle("");
            setContent("");
            setAssignedUser("");
        } catch (error) {
            alert(error.response?.data?.msg || "Post creation failed");
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("/api/posts/register", {
                name,
                email,
                password,
                role
            });
            alert(res.data.msg || "User created successfully!");
            setName("");
            setEmail("");
            setPassword("");
        } catch (error) {
            alert(error.response?.data?.msg || "User creation failed");
        }
    };
    const [userData, setUserData] = useState(null);
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axios.get("/api/posts/users");
                setUserData(res.data);
            }
            catch (error) {
                alert(error.response?.data?.msg || "Failed to fetch users");
            }
        };
        fetchUsers();
    }, []);

    const [taskcompletedBy, setTaskcompletedBy] = useState([]);
    useEffect(() => {
        const fetchCompletedTasks = async () => {
            try {
                const res = await axios.get("/api/posts/taskcompletedby");
                setTaskcompletedBy(res.data.taskCompletedBy || []);
            } catch (error) {
                alert(error.response?.data?.msg || "Failed to fetch completed tasks");
            }
        };
        fetchCompletedTasks();
    }
        , []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        logout();
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Admin Panel</h2>
            <p>Welcome, Admin! You have access to manage users and posts.</p>
            <button onClick={handleLogout}>Logout</button>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px", marginTop: "20px" }}>
                <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <select value={role} onChange={(e) => setRole(e.target.value)} required>
                    <option value="client">Client</option>
                    <option value="developer">Developer</option>
                </select>
                <button type="submit">Create User</button>
            </form>



            <br></br>
            <h2>Assign task</h2>
            <form onSubmit={handleTaskSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px", marginTop: "20px" }}>
                <input type="text" placeholder="task Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                <textarea placeholder="task Content" value={content} onChange={(e) => setContent(e.target.value)} required></textarea>

                <select
                    value={assignedUser}
                    onChange={e => setAssignedUser(e.target.value)}
                    required
                    style={{ marginBottom: "10px", padding: "8px" }}
                >
                    <option value="">Select a user </option>

                    {userData?.users
                        ?.filter(user => user.role !== "admin")
                        .map(user => (
                            <option key={user._id} value={user._id}>
                                {user.name} ({user.role})

                            </option>
                        ))}
                </select>

                <button type="submit">Create Post</button>

            </form>
            <br></br>
            <h2>Existing Users</h2>
            {userData ? (
                <ul>
                    {userData.users.map(user => (
                        <li key={user._id}>{user.name} - {user.email} ({user.role})</li>
                    ))}
                </ul>
            ) : (
                <p>Loading users...</p>
            )}
            <h2>Existing Tasks</h2>
            <p style={{ marginTop: 0, opacity: 0.8 }}>Tasks list not available from /api/posts/users. Use Developer/Client dashboards to view tasks.</p>
            <h2>Task Completed By</h2>
            {Array.isArray(taskcompletedBy) && taskcompletedBy.length > 0 ? (
                <ul>
                    {taskcompletedBy.map((item, index) => (
                        <li key={index}>
                            <p><strong>Title:</strong> {item.title}</p>
                            <p><strong>Completed by:</strong> {item.assignedBy}</p>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No completed tasks found.</p>
            )}

        </div>
    );
};

export default Admin;
