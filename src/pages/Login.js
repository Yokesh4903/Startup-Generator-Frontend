import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRocket } from "react-icons/fa";
import api from "../services/api";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post("/login", {
                email,
                password
            });

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("name", response.data.name);

            navigate("/dashboard");

        } catch (err) {

            alert(err.response?.data?.message || "Login Failed");

        }

    };

    return (

        <div className="login-page">

            <div className="glass-card">

                <FaRocket className="rocket"/>

                <h1>Startup AI</h1>

                <p>Multi-Agent Startup Simulator</p>

                <form onSubmit={login}>

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        required
                    />

                    <button>

                        Login

                    </button>

                </form>

                <div className="bottom-text">

                    Don't have an account?

                    <Link to="/signup">

                        Create Account

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Login;