import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <Link to="/">Home</Link>

          {user?.role === "employee" && (
            <>
              <Link to="/apply">Apply Leave</Link>
              <Link to="/my-requests">My Requests</Link>
              <Link to="/profile">Profile</Link>
            </>
          )}

          {user?.role === "manager" && (
            <>
              <Link to="/manager">Dashboard</Link>
              <Link to="/manager/pending">Pending</Link>
              <Link to="/manager/all">All Requests</Link>
            </>
          )}
        </div>

        <div className="navbar-right">
          {user && <span className="user-info">{user.name} ({user.role})</span>}
          {user ? (
            <button className="logout-btn" onClick={logout}>Logout</button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
