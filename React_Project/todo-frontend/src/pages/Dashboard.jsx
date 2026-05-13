import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


import "../styles/dashboard.css";

function Dashboard() {

    const [tasks, setTasks] = useState([]);

    const [title, setTitle] = useState("");
    const navigate = useNavigate();
    useEffect(() => {

        const token = localStorage.getItem("access");

        if (!token) {

            navigate("/");

        }

    }, []);

    async function fetchTasks() {

        const token = localStorage.getItem("access");

        const response = await fetch(

            "http://127.0.0.1:8000/tasks/api/tasks/",

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        const data = await response.json();

        setTasks(data);

    }

    async function createTask() {

        const token = localStorage.getItem("access");

        await fetch(

            "http://127.0.0.1:8000/tasks/api/tasks/create/",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    Authorization: `Bearer ${token}`

                },

                body: JSON.stringify({

                    title

                })

            }

        );

        setTitle("");

        fetchTasks();

    }

    async function deleteTask(id) {

        const token = localStorage.getItem("access");

        await fetch(

            `http://127.0.0.1:8000/tasks/api/tasks/delete/${id}/`,

            {

                method: "DELETE",

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        fetchTasks();

    }

    async function toggleTask(id) {

        const token = localStorage.getItem("access");

        await fetch(

            `http://127.0.0.1:8000/tasks/api/tasks/toggle/${id}/`,

            {

                method: "PUT",

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        fetchTasks();

    }

    function logout() {

        localStorage.removeItem("access");

        localStorage.removeItem("refresh");

        window.location.href = "/";

    }

    return (

        <div className="container">

            <div className="top-navbar">

                <div>

                    <h1 className="main-heading">

                        Your Tasks

                    </h1>

                    <p className="sub-text">

                        Stay productive

                    </p>

                </div>

                <button
                    className="logout-btn"
                    onClick={logout}
                >

                    Logout

                </button>

            </div>

            <div className="task-input-container">

                <input
                    type="text"
                    placeholder="Enter Task..."
                    className="task-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <button
                    className="add-btn"
                    onClick={createTask}
                >

                    Add

                </button>

            </div>

            {

                tasks.length > 0 ? (

                    <ul className="task-list">

                        {

                            tasks.map((task) => (

                                <li
                                    className="task-item"
                                    key={task.id}
                                >

                                    <div className="task-content">

                                        <input
                                            type="checkbox"
                                            checked={task.completed}
                                            onChange={() => toggleTask(task.id)}
                                            className="task-checkbox"
                                        />

                                        <span
                                            className="task-title"
                                        >

                                            {task.title}

                                        </span>

                                    </div>

                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteTask(task.id)}
                                    >

                                        Delete

                                    </button>

                                </li>

                            ))

                        }

                    </ul>

                ) : (

                    <div className="empty-state">

                        <h2>

                            No Tasks Yet

                        </h2>

                    </div>

                )

            }

        </div>

    )

}

export default Dashboard;