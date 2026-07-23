import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import "./Navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const dispatch = useDispatch();

  const { isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const closeMenu = () => {
    setIsMenuOpen(false);
  };
  const navigate = useNavigate();

  const handleLogout = () => {
  dispatch(logout());
  navigate("/login");
};


  return (
    <nav className="navbar">
      <div className="navbar-container">

        <NavLink
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
        >
          Job<span>Sarthi</span>
        </NavLink>

        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>

        <div className={`navbar-menu ${isMenuOpen ? "active" : ""}`}>

          <div className="navbar-links">
            <NavLink to="/" onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink to="/jobs" onClick={closeMenu}>
              Jobs
            </NavLink>
          </div>

          <div className="navbar-actions">

            {isAuthenticated ? (
              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className="login-btn"
                  onClick={closeMenu}
                >
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  className="register-btn"
                  onClick={closeMenu}
                >
                  Register
                </NavLink>
              </>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;