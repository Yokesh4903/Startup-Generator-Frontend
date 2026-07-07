import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";
import api from "../services/api";
import "./Signup.css";

function Signup() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const signup = async (e) => {

        e.preventDefault();

        try {

            await api.post("/signup", {
                name,
                email,
                password
            });

            alert("Account created successfully!");

            navigate("/");

        } catch (err) {

            alert(err.response?.data?.message || "Signup Failed");

        }

    };

    return (

        <div className="signup-page">

            <div className="glass-card">

                <FaUserPlus className="rocket"/>

                <h1>Create Account</h1>

                <p>Join the Multi-Agent Startup Simulator</p>

                <form onSubmit={signup}>

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e)=>setName(e.target.value)}
                        required
                    />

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

                    <button type="submit">

                        Create Account

                    </button>

                </form>

                <div className="bottom-text">

                    Already have an account?

                    <Link to="/">

                        Login

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Signup;