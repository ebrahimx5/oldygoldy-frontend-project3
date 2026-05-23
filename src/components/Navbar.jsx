import { Link } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import "../styles/Navbar.css";

function Navbar({ user, setUser }) {
  function logOut() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <nav className="navbar">
      <div className="nav-left">
        {user && (
          <>
            <Link className="nav-item" to="/dashboard">Dashboard</Link>
            <Link className="nav-item" to="/market">Market</Link>
          </>
        )}
      </div>

      <div className="nav-center">
        <Link className="logo" to="/">OLDY GOLDY</Link>
      </div>

      <div className="nav-right">
        {user ? (
          <>
            <span className="user-info">
              <FaUser style={{ marginRight: "6px" }} /> {user.username}
            </span>
            <button className="logout-btn" onClick={logOut}>Log Out</button>
          </>
        ) : (
          <>
            <Link className="nav-item" to="/sign-up">Sign up</Link>
            <Link className="nav-item" to="/sign-in">Sign in</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
