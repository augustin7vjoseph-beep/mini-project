import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const BASE = "/api/posts";

const Developer = ({ Logout }) => {
    const [tasksData, setTasksData] = useState([]);
    const [completedTasks, setCompletedTasks] = useState([]);
    const [taskcompletedby, setTaskcompletedBy] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTasks();
        fetchCompletedTasks();
        fetchTaskCompletedBy();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await axios.get(`${BASE}/tasks`);
            setTasksData(res.data.tasks || []);
        } catch (error) {
            console.error("Failed to fetch tasks:", error.response?.data?.msg || error.message);
        }
    };

    const fetchCompletedTasks = async () => {
        try {
            const res = await axios.get(`${BASE}/completed-tasks`);
            setCompletedTasks(res.data.completedTasks || []);
        } catch (error) {
            console.error("Failed to fetch completed tasks:", error.response?.data?.msg || error.message);
        }
    };

    const fetchTaskCompletedBy = async () => {
        try {
            const res = await axios.get(`${BASE}/taskcompletedby`);
            setTaskcompletedBy(res.data.taskCompletedBy || []);
        } catch (error) {
            console.error("Failed to fetch taskcompletedby:", error.response?.data?.msg || error.message);
        }
    };

    const markTaskAsCompleted = async (taskId) => {
        try {
            await axios.post(`${BASE}/tasks/${taskId}/complete`);
            fetchTasks();
            fetchCompletedTasks();
            fetchTaskCompletedBy();
        } catch (error) {
            alert(error.response?.data?.msg || "Failed to complete task");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("name");
        Logout();
        navigate("/login");
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Developer Dashboard</h2>
            <button onClick={handleLogout} style={{ marginBottom: "20px" }}>Logout</button>

            <h3>Your Tasks</h3>
            <button onClick={fetchTasks} style={{ marginBottom: "10px" }}>Refresh Tasks</button>
            {tasksData.length === 0 ? (
                <p>No tasks assigned.</p>
            ) : (
                <ul>
                    {tasksData.map((task) => (
                        <li key={task._id}>
                            <h4>{task.title}</h4>
                            <p>{task.description}</p>
                            <p><strong>Assigned to:</strong> {task.assignedTo?.name || "N/A"}</p>
                            <p><strong>Status:</strong> {task.completed ? "Completed" : "Pending"}</p>
                            {!task.completed && (
                                <button onClick={() => markTaskAsCompleted(task._id)}>
                                    Mark as Completed
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            )}

            <h3>Completed Tasks</h3>
            {completedTasks.length === 0 ? (
                <p>No completed tasks.</p>
            ) : (
                <ul>
                    {completedTasks.map((task) => (
                        <li key={task._id}>
                            <p><strong>Title:</strong> {task.title}</p>
                            <p><strong>Assigned to:</strong> {task.assignedTo?.name || "N/A"}</p>
                        </li>
                    ))}
                </ul>
            )}

            <h3>Task Completed By</h3>
            {taskcompletedby.length === 0 ? (
                <p>No data available.</p>
            ) : (
                <ul>
                    {taskcompletedby.map((item, index) => (
                        <div key={index}>
                            <p><strong>Title:</strong> {item.title}</p>
                            <p><strong>Completed by:</strong> {item.assignedBy}</p>
                        </div>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Developer;
