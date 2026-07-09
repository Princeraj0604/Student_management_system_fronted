import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <div className="home-container">
            <div className="home-card">
                <h1 className="home-title">🎓 Student Management System</h1>

                <p className="home-description">Manage all your students in one place.</p>

                <div className="home-buttons">
                    <Link to="/add-student" className="btn btn-primary"> + Add Student
                    </Link>

                    <Link to="/students" className="btn btn-success">📋 View Students
                    </Link>

                </div>
            </div>
            
        </div>
    );
}

export default Home;