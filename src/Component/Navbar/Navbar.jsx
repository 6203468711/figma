import React from "react";
import "./Navbar.css"; // Assuming you have a CSS file for styling
import { Marque } from "../Marque/Marque";

function Navbar() {
  return (
    <>
      <nav className="navbar bg-white border-bottom py-3 h-88">
        <div className="container-fluid d-flex justify-content-between align-items-center position-relative">
          {/* Left: Hamburger */}
          <button className="btn ps-5 ">
            <img src="Group 3.png" alt="" />
          </button>

          {/* Center: Logo */}
          <span className="navbar-brand position-absolute start-50 translate-middle-x fw-semibold fs-5">
            Logo Here
          </span>

          {/* Right: Icons */}
          <div className="d-flex gap-3">
            <button className="btn p-0">
              <img src="Frame.png" alt="" />
            </button>
            <button className="btn p-0">
              <img src="Frame (1).png" alt="" />
            </button>
            <button className="btn p-0">
              <img src="Frame (2).png" alt="" />
            </button>
            <button className="btn p-0">
              <img src="Frame (3).png" alt="" />
            </button>
            <button className="btn ml-4">
              <img src="Frame (4).png" alt="" />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
export default Navbar;
