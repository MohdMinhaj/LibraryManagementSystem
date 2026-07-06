import "../css/Books.css";
import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

function Books() {

    const [books, setBooks] = useState([]);

    const [search, setSearch] = useState("");

    const [editId, setEditId] = useState(null);

    const [book, setBook] = useState({
        title: "",
        author: "",
        category: "",
        publisher: "",
        isbn: "",
        quantity: ""
    });

    useEffect(() => {
        fetchBooks();
    }, []);

    // ================= Fetch All Books =================

    function fetchBooks() {

        api.get("/books")
            .then((response) => {
                setBooks(response.data);
            })
            .catch((error) => {
                console.log(error);
                toast.error("Failed to load books");
            });

    }

    // ================= Search =================

    function searchBook() {

        if (search.trim() === "") {
            fetchBooks();
            return;
        }

        api.get(`/books/search/${search}`)
            .then((response) => {
                setBooks(response.data);
            })
            .catch((error) => {
                console.log(error);
                toast.error("Search failed");
            });

    }

    // ================= Handle Input =================

    function handleChange(e) {

        setBook({
            ...book,
            [e.target.name]: e.target.value
        });

    }

    // ================= Edit =================

    function editBook(selectedBook) {

        setEditId(selectedBook.id);

        setBook({
            title: selectedBook.title,
            author: selectedBook.author,
            category: selectedBook.category,
            publisher: selectedBook.publisher,
            isbn: selectedBook.isbn,
            quantity: selectedBook.quantity
        });

    }

    // ================= Delete =================

    function deleteBook(id) {

        const confirmDelete = window.confirm("Are you sure you want to delete this book?");

        if (!confirmDelete) {
            return;
        }

        api.delete(`/books/${id}`)
            .then(() => {

                toast.success("Book Deleted Successfully");

                fetchBooks();

            })
            .catch((error) => {

                console.log(error);

                toast.error("Delete Failed");

            });

    }

    // ================= Add / Update =================

    function addBook() {

        if (editId === null) {

            api.post("/books", book)
                .then(() => {

                    toast.success("Book Added Successfully");

                    fetchBooks();

                    clearForm();

                })
                .catch((error) => {

                    console.log(error);

                    toast.error("Failed to Add Book");

                });

        } else {

            api.put(`/books/${editId}`, book)
                .then(() => {

                    toast.success("Book Updated Successfully");

                    fetchBooks();

                    clearForm();

                    setEditId(null);

                })
                .catch((error) => {

                    console.log(error);

                    toast.error("Update Failed");

                });

        }

    }

    // ================= Clear Form =================

    function clearForm() {

        setBook({
            title: "",
            author: "",
            category: "",
            publisher: "",
            isbn: "",
            quantity: ""
        });

    }

    // ================= UI =================

    return (

        <div className="books-container">

            <h1>Books Management</h1>

            <div className="books-form">

                <input
                    type="text"
                    name="title"
                    placeholder="Book Title"
                    value={book.title}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="author"
                    placeholder="Author"
                    value={book.author}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={book.category}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="publisher"
                    placeholder="Publisher"
                    value={book.publisher}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="isbn"
                    placeholder="ISBN"
                    value={book.isbn}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity"
                    value={book.quantity}
                    onChange={handleChange}
                />

                <button onClick={addBook} className="add-book">
                    {editId === null ? "Add Book" : "Update Book"}
                </button>

            </div>

            <hr />

            <div style={{ marginBottom: "20px" }}>

                <input className="box121"
                    type="text"
                    placeholder="Search Book By Title"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button onClick={searchBook} className="search-box">
                    Search
                </button>

            </div>

            <table className="books-table">

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Category</th>
                        <th>Publisher</th>
                        <th>ISBN</th>
                        <th>Total Qty</th>
                        <th>Available</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {books.map((b) => (

                        <tr key={b.id}>

                            <td>{b.id}</td>
                            <td>{b.title}</td>
                            <td>{b.author}</td>
                            <td>{b.category}</td>
                            <td>{b.publisher}</td>
                            <td>{b.isbn}</td>
                            <td>{b.quantity}</td>
                            <td>{b.availableQuantity}</td>

                            <td>

                                <button onClick={() => editBook(b)}>
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteBook(b.id)}
                                    style={{ marginLeft: "10px" }}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default Books;