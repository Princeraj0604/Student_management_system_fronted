import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">
                🎓 Student Management System
            </div>

            <div className="nav-links">
                <NavLink to="/" >Home</NavLink>
                <NavLink to="/students">Students</NavLink>
                <NavLink to="/add-student">Add Student</NavLink>

            </div>

        </nav>
    );
}

export default Navbar;