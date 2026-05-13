import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import "../styles/auth.css"

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    async function handleLogin(e) {

        e.preventDefault();

        const response = await fetch(

            "http://127.0.0.1:8000/api/token/",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    username,
                    password

                })

            }

        );

        const data = await response.json();

        if (data.access) {

            localStorage.setItem(

                "access",

                data.access

            );

            localStorage.setItem(

                "refresh",

                data.refresh

            );

            navigate("/dashboard");

        }

        else {

            setError("Invalid Credentials");

        }

    }

    return (

        <div className="container">

            <h1 className="heading">

                Welcome to Todo App

            </h1>

            <p className="sub-heading">

                Organize your tasks beautifully

            </p>

            {

                error && (

                    <div className="error">

                        {error}

                    </div>

                )

            }

            <form onSubmit={handleLogin}>

                <input
                    type="text"
                    placeholder="Username"
                    className="input-box"
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="input-box"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit" className="btn">

                    Login

                </button>

            </form>

            <p className="link-text">

                Create Account?

                <Link to="/register">

                    Sign Up

                </Link>

            </p>

        </div>

    )

}

export default Login;