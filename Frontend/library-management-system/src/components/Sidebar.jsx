import { Link } from "react-router-dom";
import "../css/Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h3>Menu</h3>

      <Link to="/">Dashboard</Link>

      <Link to="/books">Books</Link>

      <Link to="/students">Students</Link>

      <Link to="/issuebook">Issue Book</Link>

      <Link to="/issuedbooks">Issued Books</Link>
    </div>
  );
}

export default Sidebar;
