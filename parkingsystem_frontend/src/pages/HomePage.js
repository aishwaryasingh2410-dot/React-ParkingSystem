import React, { memo } from "react";
import "../App.css";
import CardList from "../components/CardList";
import SearchBar from "../components/SearchBar";
import { useState, useEffect } from "react";
import axios from "axios";
import NavBarBootstrap from "../components/NavigationBar/NavBarBootstrap";

function HomePage() {
  const [searchField, setSearchField] = useState("");
  const [parkingSpace, setparkingSpace] = useState([]);
  const [filteredParkingSpaces, setfilteredParkingSpaces] =
    useState(parkingSpace);

  useEffect(() => {
    axios
      .get("http://localhost:8080/parkingspace")
      .then((response) => {
        console.log(response.data.data);
        setparkingSpace(response.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    const newFilteredParkingSpace = parkingSpace.filter((parking) =>
      parking.parkingspace_name.toLocaleLowerCase().includes(searchField)
    );
    setfilteredParkingSpaces(newFilteredParkingSpace);
  }, [parkingSpace, searchField]);

  const onSearchChange = (event) => {
    const searchFieldString = event.target.value.toLowerCase();
    setSearchField(searchFieldString);
  };

  return (
    <>
      <NavBarBootstrap />
      <div className="appHomePage">
        <div className="text-center">
          <h1 className="appHomeTitle">Parkings</h1>

          <SearchBar
            onChangeHandler={onSearchChange}
            placeholder="Search Parkings"
          />
          <br />
        </div>
        <div className="container_for_cardlist">
          <CardList
            component="detail"
            parkings={filteredParkingSpaces}
            btnText="Book"
            className="card-update-dashbord-header-btn"
            routeUrl="/detail"
          />
        </div>
      </div>
    </>
  );
}
export default memo(HomePage);
