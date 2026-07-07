import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaHome, FaRocket, FaSignOutAlt } from "react-icons/fa";

import "./Sidebar.css";

function Sidebar() {

    const location = useLocation();
    const navigate = useNavigate();

    const logout = () => {

        localStorage.clear();
        navigate("/");

    };

    return (

        <aside className="sidebar">

            <div className="sidebar-logo">

                <FaRocket className="rocket"/>

                <h2>Startup AI</h2>

            </div>

            <nav>

                <Link
                    to="/dashboard"
                    className={location.pathname === "/dashboard" ? "active" : ""}
                >

                    <FaHome />

                    Dashboard

                </Link>

            </nav>

            <button
                className="sidebar-logout"
                onClick={logout}
            >

                <FaSignOutAlt />

                Logout

            </button>

        </aside>

    );

}

export default Sidebar;