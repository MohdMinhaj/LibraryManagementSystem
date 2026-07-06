import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import "../css/Books.css";

function IssuedBooks() {

    const [issuedBooks, setIssuedBooks] = useState([]);
    const [students, setStudents] = useState([]);
    const [books, setBooks] = useState([]);

    useEffect(() => {

        fetchIssuedBooks();
        fetchStudents();
        fetchBooks();

    }, []);

    // Fetch Issued Books
    function fetchIssuedBooks() {

        api.get("/issuebook")
            .then((response) => {

                setIssuedBooks(response.data);

            })
            .catch((error) => {

                console.log(error);

            });

    }

    // Fetch Students
    function fetchStudents() {

        api.get("/students")
            .then((response) => {

                setStudents(response.data);

            })
            .catch((error) => {

                console.log(error);

            });

    }

    // Fetch Books
    function fetchBooks() {

        api.get("/books")
            .then((response) => {

                setBooks(response.data);

            })
            .catch((error) => {

                console.log(error);

            });

    }

    // Return Book
    function returnBook(issueId) {

        api.put(`/issuebook/return/${issueId}`)

            .then((response) => {

                toast.success(response.data);

                fetchIssuedBooks();
                fetchBooks();

            })

            .catch((error) => {

                console.log(error);

                toast.error("Failed");

            });

    }

    // Student Name
    function getStudentName(studentId) {

        const student = students.find(
            (s) => s.studentId === studentId
        );

        return student ? student.studentName : "N/A";

    }

    // Book Name
    function getBookTitle(bookId) {

        const book = books.find(
            (b) => b.id === bookId
        );

        return book ? book.title : "N/A";

    }

    return (

        <div className="books-container">

            <h1>Issued Books</h1>

            <table className="books-table">

                <thead>

                    <tr>

                        <th>Issue ID</th>
                        <th>Student</th>
                        <th>Book</th>
                        <th>Issue Date</th>
                        <th>Return Date</th>
                        <th>Status</th>
                        <th>Fine</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        issuedBooks.map((issue) => (

                            <tr key={issue.issueId}>

                                <td>{issue.issueId}</td>

                                <td>
                                    {getStudentName(issue.studentId)}
                                </td>

                                <td>
                                    {getBookTitle(issue.bookId)}
                                </td>

                                <td>{issue.issueDate}</td>

                                <td>{issue.returnDate}</td>

                                <td>{issue.status}</td>

                                <td>₹ {issue.fine}</td>

                                <td>

                                    {

                                        issue.status === "Issued" ?

                                            <button
                                                onClick={() =>
                                                    returnBook(issue.issueId)
                                                }
                                            >
                                                Return
                                            </button>

                                            :

                                            <span>Returned</span>

                                    }

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default IssuedBooks;