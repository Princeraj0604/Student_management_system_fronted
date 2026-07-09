import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

import { getStudentById, updateStudent } from "../services/studentService";
import "./AddStudent.css";

function EditStudent() {

    const [student, setStudent] = useState({
        name:"",
        email:"",
        phone:"",
        rollNumber:"",
        gender:"",
        dob:"",
        address:"",
        course:""
    });

    const {id} = useParams();
    const navigate = useNavigate();

    const fetchStudent = async ()=>{
        try{
            const response = await getStudentById(id);
            setStudent({
                ...response.data,
                dob: response.data.dob ? response.data.dob.split("T")[0] : ""
            });
        }
        catch(err){
            console.log(err);
        }
    }

    const handleChange = (e)=>{
        setStudent({
            ...student,[e.target.name]: e.target.value
        });
    }

    const handleUpdate = async(e)=>{
        e.preventDefault();
        try{
            await updateStudent(id,student);
            navigate("/students");
        }
        catch(err){
            console.log(err);
        }   
    }

    useEffect(()=>{
        fetchStudent();
    },[id]);

    return (
        <div className="add-student-container">

            <form className="student-form" onSubmit={handleUpdate}>
            <h1 className="form-title"> ✏ Edit Student</h1>
            
            <div className="form-grid">
                <input className="form-input" type="text" name="name" placeholder="Name"
                value={student.name} onChange={handleChange}
                ></input>

                <input className="form-input" type="email" name="email" placeholder="Email"
                value={student.email} onChange={handleChange}
                ></input>

                <input className="form-input" type="text" name="phone" placeholder="Phone"
                value={student.phone} onChange={handleChange}
                ></input>

                <input className="form-input" type="text" name="rollNumber" placeholder="Roll Number"
                value={student.rollNumber} onChange={handleChange}
                ></input>

                <select className="form-input" name="gender" value={student.gender} onChange={handleChange}>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                </select>

                <input className="form-input" type="date" name="dob" 
                value={student.dob} onChange={handleChange}
                ></input>

                <input className="form-input" type="text" name="address" placeholder="Address"
                value={student.address} onChange={handleChange}
                ></input>

                <input className="form-input" type="text" name="course" placeholder="Course"
                value={student.course} onChange={handleChange}
                ></input>

            </div>

            <button className="submit-btn" type="submit">Update Student</button>
            <Link to="/students" className="cancel-btn">Cancel</Link>
        </form>
        </div>
    );
}

export default EditStudent;