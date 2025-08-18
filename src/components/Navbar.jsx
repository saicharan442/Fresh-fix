// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import user from "../assets/user.png";
import troll from "../assets/troll.jpg";


export default function Navbar() {
  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">
          <img
            src={logo}
            alt="Fresh & Fix Logo"
            style={{ height: "40px", marginRight: "10px" }}
          />
          <Link to="/">Fresh & Fix</Link>
        </div>
        
        <div className="nav-actions">
          <Link to="/trollpage">
            <img
              src={troll}
              alt="Troll"
              style={{
                height: "30px",
                marginRight: "10px",
                marginTop: "-2px",
                cursor: "pointer",
              }}
            />
          </Link>

          <div className="user-menu">
            <img
              src={user}
              alt="User"
              className="user-icon"
            />
            <div className="dropdown">
              <Link to="/signin">Sign In</Link>
              <Link to="/register">Register</Link>
            </div>
          </div>
        </div>
      </nav>

      <style>{`
        .navbar {
          top:0;
          left:0;
          right:0;
          margin:0px;
          display: flex;
          align-items: center;
          position: sticky;
          z-index: 100;
          justify-content: space-between;
          background-color: #ffffff;
          padding: 12px 24px;
          color: white;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }

        .nav-logo a {
          color: black;
          text-decoration: none;
          font-size: 1.4rem;
          font-weight: bold;
        }
        .nav-logo{
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 0 10px;
          border-radius: 8px;
          background-color: #ffffffff;
        }

        .nav-search input {
          padding: 8px 12px;
          border: none;
          border-radius: 4px;
          width: 250px;
          outline: none;
        }

        .nav-search input:focus {
          box-shadow: 0 0 5px rgba(255, 255, 255, 0.4);
        }
        .nav-actions{
          display: flex;
          align-items: center;
          
        }

        .user-menu {
          position: relative;
          display: inline-block;
        }

        .user-icon {
          height: 30px;
          margin-right: 10px;
          cursor: pointer;
        }

        .dropdown {
          display: none;
          position: absolute;
          top: 40px;
          right: 0;
          background-color: #fff;
          color: #333;
          min-width: 120px;
          border-radius: 4px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          z-index: 1000;
        }

        .dropdown a {
          display: block;
          padding: 10px;
          text-decoration: none;
          color: #333;
        }

        .dropdown a:hover {
          background-color: #f2f2f2;
        }

        .user-menu:hover .dropdown {
          display: block;
        }

        @media (max-width: 768px) {
          .nav-search input {
            width: 150px;
          }
        }
      `}</style>
    </>
  );
}
