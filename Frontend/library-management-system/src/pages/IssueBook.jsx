import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import "../css/IssueBook.css";

function IssueBook() {
  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);

  const today = new Date();

  const issue = today.toISOString().split("T")[0];

  const due = new Date();

  due.setDate(today.getDate() + 7);

  const returnDate = due.toISOString().split("T")[0];

  const [issueBook, setIssueBook] = useState({
    studentId: "",
    bookId: "",
    issueDate: issue,
    returnDate: returnDate,
  });

  useEffect(() => {
    fetchStudents();
    fetchBooks();
  }, []);

  function fetchStudents() {
    api
      .get("/students")

      .then((response) => {
        setStudents(response.data);
      })

      .catch((error) => {
        console.log(error);
      });
  }

  function fetchBooks() {
    api
      .get("/books")

      .then((response) => {
        setBooks(response.data);
      })

      .catch((error) => {
        console.log(error);
      });
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setIssueBook({
      ...issueBook,

      [name]: value,
    });

    if (name === "studentId") {
      const student = students.find((s) => s.studentId == value);

      setSelectedStudent(student);
    }

    if (name === "bookId") {
      const book = books.find((b) => b.id == value);

      setSelectedBook(book);
    }
  }

  function issueBookData() {
    if (issueBook.studentId === "" || issueBook.bookId === "") {
      toast.error("Please Select Student and Book");

      return;
    }

    api
      .post("/issuebook", issueBook)

      .then((response) => {
        toast.success(response.data);

        fetchBooks();

        setIssueBook({
          studentId: "",

          bookId: "",

          issueDate: issue,

          returnDate: returnDate,
        });

        setSelectedBook(null);

        setSelectedStudent(null);
      })

      .catch((error) => {
        console.log(error);

        toast.error("Failed to Issue Book");
      });
  }

  return (
    <div className="issue-container">
      <h1>📖 Issue Book</h1>

      <div className="issue-grid">
        {/* Left Side */}

        <div className="left-panel">
          <div className="card">
            <h3>Select Student</h3>

            <select
              name="studentId"
              value={issueBook.studentId}
              onChange={handleChange}
            >
              <option value="">Select Student</option>

              {students.map((student) => (
                <option key={student.studentId} value={student.studentId}>
                  {student.studentName}
                </option>
              ))}
            </select>
          </div>

          <div className="card">
            <h3>Select Book</h3>

            <select
              name="bookId"
              value={issueBook.bookId}
              onChange={handleChange}
            >
              <option value="">Select Book</option>

              {books.map((book) => (
                <option
                  key={book.id}
                  value={book.id}
                  disabled={book.availableQuantity === 0}
                >
                  {book.title}

                  {book.availableQuantity === 0 ? " (Out of Stock)" : ""}
                </option>
              ))}
            </select>
          </div>

          <div className="date-grid">
            <div>
              <label>Issue Date</label>

              <input
                type="date"
                name="issuDate"
                value={issueBook.issueDate}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Return Date</label>

              <input
                type="date"
                name="returnDate"
                value={issueBook.returnDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <button className="issue-btn" onClick={issueBookData}>
            📖 Issue Book
          </button>
        </div>

        {/* Right Side */}

        <div className="right-panel">
          <div className="info-card">
            <h2>👨 Student Details</h2>

            {selectedStudent ? (
              <>
                <p>
                  <strong>Name :</strong>

                  {selectedStudent.studentName}
                </p>

                <p>
                  <strong>Email :</strong>

                  {selectedStudent.email}
                </p>

                <p>
                  <strong>Mobile :</strong>

                  {selectedStudent.mobile}
                </p>

                <p>
                  <strong>Course :</strong>

                  {selectedStudent.course}
                </p>

                <p>
                  <strong>Year :</strong>

                  {selectedStudent.year}
                </p>
              </>
            ) : (
              <p>Select Student</p>
            )}
          </div>

          <div className="info-card">
            <h2>📚 Book Details</h2>

            {selectedBook ? (
              <>
                <p>
                  <strong>Title :</strong>

                  {selectedBook.title}
                </p>

                <p>
                  <strong>Author :</strong>

                  {selectedBook.author}
                </p>

                <p>
                  <strong>Category :</strong>

                  {selectedBook.category}
                </p>

                <p>
                  <strong>Publisher :</strong>

                  {selectedBook.publisher}
                </p>

                <p>
                  <strong>ISBN :</strong>

                  {selectedBook.isbn}
                </p>

                <p>
                  <strong>Available :</strong>

                  {selectedBook.availableQuantity}
                </p>
              </>
            ) : (
              <p>Select Book</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default IssueBook;
