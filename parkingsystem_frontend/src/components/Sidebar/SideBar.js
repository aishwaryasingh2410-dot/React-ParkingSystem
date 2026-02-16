import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import SideBarItem from "./SideBarItem";

import "./Sidebarstyles.css";
import logo from "../../assets/images/admin.png";
import LogoutIcon from "../../assets/icons/logout.svg";
import { useHistory } from "react-router-dom";

function SideBar({ menu }) {
  const history = useHistory();
  const location = useLocation();

  const [active, setActive] = useState(1);

  useEffect(() => {
    menu.forEach((element) => {
      if (location.pathname === element.path) {
        setActive(element.id);
      }
    });
  }, [location.pathname]);

  const __navigate = (id) => {
    setActive(id);
  };

  const LogoutHandleBookButtonClick = () => {
    sessionStorage.removeItem("isloggedin");
    sessionStorage.removeItem("userName");
    sessionStorage.removeItem("userId");
    history.push("/admin-login");
  };

  return (
    <nav className="sidebar">
      <div className="sidebar-container">
        <div className="sidebar-logo-container">
          <img src={logo} alt="logo" />
        </div>

        <div className="sidebar-container">
          <div className="sidebar-items">
            {menu.map((item, index) => (
              <div key={index} onClick={() => __navigate(item.id)}>
                <SideBarItem active={item.id === active} item={item} />
              </div>
            ))}
          </div>

          <div className="sidebar-footer">
            <button
              style={{
                paddingBottom: "10px",
                paddingTop: "350px",
                backgroundColor: "transparent",
                border: "none",
                color: "#000000",
                cursor: "pointer",
                fontSize: "16px",
                padding: 0,
                float: "left",
                textAlign: "left",
              }}
              onClick={LogoutHandleBookButtonClick}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default SideBar;
