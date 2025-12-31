import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "15px", background: "#1e293b",fontSize: "30px" }}>
      <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
      <Link to="/about" style={{ margin: "10px", color: "white" }}>About</Link>
      <Link to="/users" style={{ margin: "10px", color: "white" }}>Users</Link>
      <Link to="/dashboard" style={{ margin: "10px", color: "white" }}>Dashboard</Link>
    </nav>
  );
}

export default Navbar;
