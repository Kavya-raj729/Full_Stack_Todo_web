import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import "../styles/auth.css";

function Register() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");

    async function handleRegister(e) {

        e.preventDefault();

        if (password !== confirmPassword) {

            setError("Passwords do not match");

            return;

        }

        const response = await fetch(

            "http://127.0.0.1:8000/api/register/",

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

        if (data.message) {

            navigate("/");

        }

        else {

            setError(data.error);

        }

    }

    return (

        <div className="container">

            <h1 className="heading">

                Create Account

            </h1>

            <p className="sub-heading">

                Join and manage tasks efficiently

            </p>

            {

                error && (

                    <div className="error">

                        {error}

                    </div>

                )

            }

            <form onSubmit={handleRegister}>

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

                <input
                    type="password"
                    placeholder="Confirm Password"
                    className="input-box"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <button type="submit" className="btn">

                    Register

                </button>

            </form>

            <p className="link-text">

                Already have an account?

                <Link to="/">

                    Login

                </Link>

            </p>

        </div>

    )

}

export default Register;