import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getStudentById } from "../services/studentService";
import "./ViewStudent.css";

function ViewStudent() {
  const [student, setStudent] = useState({});
  const { id } = useParams();

  const fetchStudent = async () => {
    try {
      const response = await getStudentById(id);
      setStudent(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStudent();
  }, [id]);

  return (
    <div className="view-container">
      <div className="student-card">
        <h1 className="view-title">Student Details</h1>
        {/* <p>Name: {student.name}</p>
                <p>Email: {student.email}</p>
                <p>Phone: {student.phone}</p>
                <p>Roll Number: {student.rollNumber}</p>
                <p>Gender: {student.gender}</p>
                <p>DOB: {student.dob}</p>
                <p>Address: {student.address}</p>
                <p>Course: {student.course}</p> */}

        <div className="detail-row">
          <span className="label">Name</span>
          <span className="value">{student.name}</span>
        </div>

        <div className="detail-row">
          <span className="label">Email</span>
          <span className="value">{student.email}</span>
        </div>

        <div className="detail-row">
          <span className="label">Phone</span>
          <span className="value">{student.phone}</span>
        </div>

        <div className="detail-row">
          <span className="label">Roll Number</span>
          <span className="value">{student.rollNumber}</span>
        </div>

        <div className="detail-row">
          <span className="label">Gender</span>
          <span className="value">{student.gender}</span>
        </div>

        <div className="detail-row">
          <span className="label">DOB</span>
          <span className="value">{student.dob?.split("T")[0]}</span>
        </div>

        <div className="detail-row">
          <span className="label">Address</span>
          <span className="value">{student.address}</span>
        </div>

        <div className="detail-row">
          <span className="label">Course</span>
          <span className="value">{student.course}</span>
        </div>

        <div>
            <Link to="/students" className="back-btn">← Back</Link>
            <Link to={`/edit-student/${student._id}`} className="edit-btn">✏ Edit Student</Link>
        </div>
      </div>
    </div>
  );
}

export default ViewStudent;
