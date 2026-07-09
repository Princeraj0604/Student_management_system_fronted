import { useState } from "react";
import axios from "axios";
// import { addStudent } from "../services/studentService";
import "./AddStudent.css";


function AddStudent(){
    
    const [student, setStudent]=useState({
        name:"",
        email:"",
        phone:"",
        rollNumber:"",
        gender:"",
        dob:"",
        address:"",
        course:""
    });

    const handleChange = (e)=>{
        setStudent({
            ...student,[e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (e)=>{
        e.preventDefault();

        console.log("Submit Button Clicked");
        console.log(student);

        try{
            const response = await axios.post(
                "http://localhost:3000/api/students", student
            );
            console.log(response.data);
        }
        catch(err){
            console.log(err);
        }
        
    };

    return(
        <div className="add-student-container">
            
            <form className="student-form" onSubmit={handleSubmit}>
            <h1 className="form-title">Add New Student</h1>
            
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

                <input className="form-input" type="text" name="gender" placeholder="Gender"
                value={student.gender} onChange={handleChange}
                ></input>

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
                <button className="submit-btn" type="submit">Add Student</button>
        </form>

        </div>
    );

}

export default AddStudent;