import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import StudentList from "./pages/StudentList";
import AddStudent from "./pages/AddStudent";
import ViewStudent from "./pages/ViewStudent";
import EditStudent from "./pages/EditStudent";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
function App() {
    return (
        <BrowserRouter>
            <div className="app">
            <Navbar />

            <main className="main-content">
            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/students" element={<StudentList />} />

                <Route path="/add-student" element={<AddStudent />} />

                <Route path="/students/:id" element={<ViewStudent />} />

                <Route path="/edit-student/:id" element={<EditStudent />} />

            </Routes>
            </main>
            
            <Footer></Footer>
            </div>
        </BrowserRouter>
    );
}

export default App;