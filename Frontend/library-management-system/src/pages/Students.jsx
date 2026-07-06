import "../css/Books.css";
import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

function Students() {

    const [students, setStudents] = useState([]);

    const [search, setSearch] = useState("");

    const [editId, setEditId] = useState(null);

    const [student, setStudent] = useState({
        studentName: "",
        email: "",
        mobile: "",
        course: "",
        year: ""
    });

    useEffect(() => {
        fetchStudents();
    }, []);

    // Fetch All Students
    function fetchStudents() {

        api.get("/students")
            .then((response) => {
                setStudents(response.data);
            })
            .catch((error) => {
                console.log(error);
                toast.error("Failed to load students");
            });

    }

    // Search Student
    function searchStudent() {

        if (search.trim() === "") {
            fetchStudents();
            return;
        }

        api.get(`/students/search/${search}`)
            .then((response) => {
                setStudents(response.data);
            })
            .catch((error) => {
                console.log(error);
                toast.error("Search Failed");
            });

    }

    // Handle Input
    function handleChange(e) {

        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });

    }

    // Edit Student
    function editStudent(selectedStudent) {

        setEditId(selectedStudent.studentId);

        setStudent({
            studentName: selectedStudent.studentName,
            email: selectedStudent.email,
            mobile: selectedStudent.mobile,
            course: selectedStudent.course,
            year: selectedStudent.year
        });

    }

    // Delete Student
    function deleteStudent(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) return;

        api.delete(`/students/${id}`)
            .then(() => {

                toast.success("Student Deleted Successfully");

                fetchStudents();

            })
            .catch((error) => {

                console.log(error);

                toast.error("Delete Failed");

            });

    }

    // Add / Update Student
    function addStudent() {

        if (editId === null) {

            api.post("/students", student)
                .then(() => {

                    toast.success("Student Added Successfully");

                    fetchStudents();

                    clearForm();

                })
                .catch((error) => {

                    console.log(error);

                    toast.error("Failed to Add Student");

                });

        } else {

            api.put(`/students/${editId}`, student)
                .then(() => {

                    toast.success("Student Updated Successfully");

                    fetchStudents();

                    setEditId(null);

                    clearForm();

                })
                .catch((error) => {

                    console.log(error);

                    toast.error("Update Failed");

                });

        }

    }

    // Clear Form
    function clearForm() {

        setStudent({
            studentName: "",
            email: "",
            mobile: "",
            course: "",
            year: ""
        });

    }


    return (

    <div className="books-container">

        <h1>Student Management</h1>

        <div className="books-form">

            <input
                type="text"
                name="studentName"
                placeholder="Student Name"
                value={student.studentName}
                onChange={handleChange}
            />

            <input
                type="email"
                name="email"
                placeholder="Email"
                value={student.email}
                onChange={handleChange}
            />

            <input
                type="text"
                name="mobile"
                placeholder="Mobile Number"
                value={student.mobile}
                onChange={handleChange}
            />

            <input
                type="text"
                name="course"
                placeholder="Course"
                value={student.course}
                onChange={handleChange}
            />

            <input
                type="number"
                name="year"
                placeholder="Year"
                value={student.year}
                onChange={handleChange}
            />

            <button onClick={addStudent}>
                {editId == null ? "Add Student" : "Update Student"}
            </button>

        </div>

        <hr />

        <div style={{ marginBottom: "20px" }}>

            <input
                type="text"
                placeholder="Search Student By Name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={searchStudent}>
                Search
            </button>

        </div>

        <table className="books-table">

            <thead>

                <tr>

                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Course</th>
                    <th>Year</th>
                    <th>Action</th>

                </tr>

            </thead>

            <tbody>

                {

                    students.map((s) => (

                        <tr key={s.studentId}>

                            <td>{s.studentId}</td>
                            <td>{s.studentName}</td>
                            <td>{s.email}</td>
                            <td>{s.mobile}</td>
                            <td>{s.course}</td>
                            <td>{s.year}</td>

                            <td>

                                <button
                                    onClick={() => editStudent(s)}
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteStudent(s.studentId)}
                                    style={{ marginLeft: "10px" }}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))

                }

            </tbody>

        </table>

    </div>

);

}

export default Students;