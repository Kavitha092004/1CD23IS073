import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#1976d2",
      }}
    >
      <h2 style={{ color: "white" }}>Notifications</h2>

      <div>
        <Link
          style={{
            color: "white",
            marginRight: "20px",
            textDecoration: "none",
          }}
          to="/"
        >
          Priority
        </Link>

        <Link
          style={{
            color: "white",
            textDecoration: "none",
          }}
          to="/notifications"
        >
          All
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;