import "./Navbar.css";

function Navbar() {

    const name = localStorage.getItem("name") || "User";

    const logout = () => {

        localStorage.clear();

        window.location.href = "/";

    };

    return (

        <header className="navbar">

    <div className="navbar-left">

        <h2>Multi-Agent Startup Simulator</h2>

        <p>Welcome back, {name}</p>

    </div>

    <div className="navbar-right">

        <div className="avatar">

            {name.charAt(0).toUpperCase()}

        </div>

        <button
            className="logout-btn"
            onClick={logout}
        >
            Logout
        </button>

    </div>

</header>

    );

}

export default Navbar;