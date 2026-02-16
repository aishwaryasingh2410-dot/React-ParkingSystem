import React from "react";
import "../App.css";
import CardList from "../components/CardList";
import SearchBar from "../components/SearchBar";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import NavBarBootstrap from "../components/NavigationBar/NavBarBootstrap";

function MyBookings() {
  const [searchField, setSearchField] = useState("");
  const [bookings, setBookings] = useState([]);
  const userId = sessionStorage.getItem("userId");

  useEffect(() => {
    axios
      .get(`http://localhost:8080/customerbooking/${userId}`)
      .then((response) => {
        console.log(response.data.data);
        setBookings(response.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <>
      <NavBarBootstrap />
      <div className="appHomePage">
        <div className="text-center">
          <h1 className="appHomeTitle">Bookings</h1>
          <br />
        </div>
        <div className="container_for_cardlist">
          <CardList
            component="booking"
            parkings={bookings}
            btnText="Delete"
            className="card-delete-dashbord-header-btn"
            routeUrl="/mybookings"
          />
        </div>
      </div>
    </>
  );
}

export default MyBookings;
