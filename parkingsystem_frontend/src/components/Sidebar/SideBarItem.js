import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Sidebarstyles.css";

const SideBarItem = ({ item, active }) => {
  const [hideLink, setHideLink] = useState(false);

  const handleLinkHover = () => {
    setHideLink(true);
  };
  return (
    <Link
      to={item.path}
      className={active ? "sidebar-item-active" : "sidebar-item"}
    >
      <img
        src={item.icon}
        alt={`icon-${item.icon}`}
        className="sidebar-item-icon"
      />
      <span className="sidebar-item-label">{item.title}</span>
    </Link>
  );
};
export default SideBarItem;
