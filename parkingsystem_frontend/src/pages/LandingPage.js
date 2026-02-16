import React from "react";
import { Link, useHistory } from "react-router-dom";

import "../App.css";
import BackgroundImage from "../assets/car.jpg";

export default function LandingPage() {
  const history = useHistory();

  const navigateToUpdate = () => {
    window.location.reload(history.push("/login"));
  };

  return (
    <header style={HeaderStyle}>
      <h3 className="main-title text-center">Parking System</h3>
      <p className="main-para text-center">
        <b>join us to get you a spot</b>
      </p>
      <div className="buttons text-center">
        <Link to="/login">
          <button className="primary-button">log in</button>
        </Link>
        <Link to="/register">
          <button className="primary-button" id="reg_btn">
            <span>register </span>
          </button>
        </Link>
      </div>
      <Link to="/admin-login">
        <button className="  corner-button primary-button">
          <span>Admin </span>
        </button>
      </Link>
    </header>
  );
}

const HeaderStyle = {
  width: "100%",
  height: "100vh",
  background: `url(${BackgroundImage})`,

  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
};
