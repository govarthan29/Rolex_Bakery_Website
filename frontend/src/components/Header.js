import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Header.css";
import { Dropdown } from "react-bootstrap";

const Header = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("User"));

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:4000/api/auth/logout", {
        method: "GET",
        credentials: "include",
      });
      localStorage.removeItem("User");
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
      alert("Error logging out");
    }
  };

  // ✅ only for display (does NOT change backend)
  const displayName = user?.name || "User";
  const getInitials = (name) => {
    return (name || "U")
      .trim()
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
  };

  return (
    <nav className="bakery-navbar">
      <div className="nav-container">
        {/* LOGO + NAME (same line) */}
        <Link className="brand-area" to="/">
          <img
            src="/img/logo/rolex-logo.png"
            alt="Rolex Cakes & Bakery"
            className="logo-img"
          />
          <span className="brand-line">Rolex Cakes & Bakery</span>
        </Link>

        {/* CENTER */}
        <div className="nav-center">
          <Link to="/">Home</Link>
          <Link to="/store">Shop</Link>
          <Link to="/userProfile">Profile</Link>
          <Link to="/ChatBot">Assistant</Link>
        </div>

        {/* RIGHT */}
        <div className="nav-right">
          <Link className="cart-btn" to="/cart">
            Cart
          </Link>

          {!user ? (
            <Link className="login-btn" to="/login">
              Login
            </Link>
          ) : (
            <Dropdown align="end">
              {/* ✅ replaced only this UI */}
              <Dropdown.Toggle className="userToggle" id="user-dropdown">
                <span className="userAvatar">{getInitials(displayName)}</span>
                <span className="userName">{displayName}</span>
                <span className="caretIcon">▾</span>
              </Dropdown.Toggle>

              <Dropdown.Menu className="userMenuDrop">
                {user.role === "admin" && (
                  <Dropdown.Item onClick={() => navigate("/admin/dashboard")}>
                    Dashboard
                  </Dropdown.Item>
                )}
                <Dropdown.Item onClick={() => navigate("/UserOrders")}>
                  Orders
                </Dropdown.Item>
                <Dropdown.Item onClick={handleLogout} className="text-danger">
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;