import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:3000/api"
});

// export const addStudent = (student)=>{
//     return API.post("/students", student);
// }

export const getStudents = () => {
    return API.get("/students");
};

export const deleteStudent = (id)=>{
    return API.delete(`/students/${id}`);
}

export const getStudentById = (id)=>{
    return API.get(`/students/${id}`);
}

export const updateStudent = (id,student)=>{
    return API.put(`/students/${id}`, student);
}

export default API;

