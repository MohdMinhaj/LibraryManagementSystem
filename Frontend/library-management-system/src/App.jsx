import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import Students from "./pages/Students";
import IssueBook from "./pages/IssueBook";
import IssuedBooks from "./pages/IssuedBooks";
import Header from "./components/Header";

function App() {

  return (

    <BrowserRouter>
          <Header />

      <div className="app-layout">

        <Sidebar />

        <div className="main-content">

          <Routes>

            <Route path="/" element={<Dashboard />} />

            <Route path="/books" element={<Books />} />

            <Route path="/students" element={<Students />} />

            <Route path="/issuebook" element={<IssueBook />} />

            <Route path="/issuedbooks" element={<IssuedBooks />} />

          </Routes>

        </div>

      </div>

      <ToastContainer
        position="top-right"
        autoClose={2000}
      />

    </BrowserRouter>

  );

}

export default App;