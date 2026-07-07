import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import "./History.css";

function History() {

    const [history, setHistory] = useState([]);

    useEffect(() => {

        fetchHistory();

    }, []);

    const fetchHistory = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/history", {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            });

            setHistory(response.data);

        }

        catch {

            alert("Failed to load history.");

        }

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main">

                <Navbar />

                <div className="content">

                    <div className="hero-card">

                        <h1>📜 Startup History</h1>

                        <p>

                            View all previously generated startup plans.

                        </p>

                    </div>

                    {

                        history.map((item)=>(

                            <div
                                className="history-card"
                                key={item.id}
                            >

                                <h2>

                                    {item.idea}

                                </h2>

                                <p>

                                    {item.created_at}

                                </p>

                                <button>

                                    View Report

                                </button>

                            </div>

                        ))

                    }

                </div>

            </div>

        </div>

    );

}

export default History;