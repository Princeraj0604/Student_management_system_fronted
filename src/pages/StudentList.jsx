import { useEffect, useState } from "react";
import { deleteStudent, getStudents } from "../services/studentService";
import { Link } from "react-router-dom";
import "./StudentList.css";

function StudentList() {

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");

    const fetchStudents = async ()=>{
        try{
            const response = await getStudents();
            setStudents(response.data)

        }
        catch(err){
            console.log(err);
        }
    }

    const handleDelete = async (id)=>{
        try{
            await deleteStudent(id);
            fetchStudents();
        }
        catch(err){
            console.log(err);
        }
    };

    useEffect(()=>{
        fetchStudents();
    },[]);

    const filteredStudents = students.filter((student) => {
        return(
            student.name.toLowerCase().includes(search.toLowerCase()) ||
            student.email.toLowerCase().includes(search.toLowerCase())
        );
    });

    const totalStudents = students.length;
    const maleStudents = students.filter(
        (student)=>student.gender === "Male"
    ).length;

    const femaleStudents = students.filter(
        (student)=>student.gender === "Female"
    ).length;

    const totalCourses = new Set(
        students.map((student)=>student.course)
    ).size;

    

    return (
        <div className="student-page">
            <div className="student-header">
                <h1>Student List</h1>
                <Link to="/add-student" className="add-student-btn"> + Add Student</Link>
            </div>

            <div className="dashboard-cards">
                <div className="card total-card">
                <h3>Total Students</h3>
                <h2>{totalStudents}</h2>
            </div>

            <div className="card male-card">
                <h3>Male Students</h3>
                <h2>{maleStudents}</h2>
            </div>

            <div className="card female-card">
                <h3>Female Students</h3>
                <h2>{femaleStudents}</h2>
            </div>

            <div className="card course-card">
                <h3>Total Courses</h3>
                <h2>{totalCourses}</h2>
            </div>
        </div>

            <div className="search-box">
                <input type="text" placeholder="🔍 Search by Name or Email"
                    className="search-input" value={search} onChange={(e)=>setSearch(e.target.value)}/>
            </div>
            
            <table className="student-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                
                <tbody>
                    {
                        filteredStudents.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="no-students">No students found.</td>
                            </tr>
                        ) : 
                        filteredStudents.map((student,index) =>(

                            <tr key={student._id}>
                                <td>{index+1}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.course}</td>

                                <td>
                                    <Link to={`/students/${student._id}`}>
                                        <button className="view-btn">View</button>
                                    </Link>

                                    <Link to={`/edit-student/${student._id}`}>
                                        <button className="edit-btn">Edit</button>
                                    </Link>


                                    <button className="delete-btn" onClick={()=>{
                                        handleDelete(student._id)
                                    }}>Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}

export default StudentList;