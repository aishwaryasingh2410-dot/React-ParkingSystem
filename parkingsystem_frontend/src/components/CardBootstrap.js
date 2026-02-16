import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
  MDBBtn,
  MDBRipple,
} from "mdb-react-ui-kit";
import "./Card.css";
import { useHistory } from "react-router-dom";
import React, { memo, useState, useEffect } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import payment from "../assets/parkingspaces/7.jpg";

function CardBootstrap({ parking, btnText, className, routeUrl, idToPass }) {
  const images = require.context("../assets/parkingspaces", true);
  const someVariable = "9";

  const btnText1 = btnText;
  console.log(parking);
  const history = useHistory();

  const handleBookButtonClick = (routeUrl, imageName) => {
    history.push({
      pathname: routeUrl,
      state: { id: idToPass, imgName: imageName },
    });
  };

  const handleDeleteOfBooking = (routeUrl, id) => {
    axios
      .delete(`http://localhost:8080/deleteBooking/${id}`)
      .then((response) => {
        console.log(response.data);
        window.location.reload();
        // history.push("/home");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="card-container">
      {routeUrl == "/mybookings" ? (
        <MDBCard>
          {/* <MDBCardImage className="card-image" src={imagePark} /> */}

          <MDBCardBody>
            <MDBCardTitle></MDBCardTitle>
            <MDBCardText>Slot No: {parking.slot_name}</MDBCardText>
            <MDBCardText>Date Booked: {parking.date_booked}</MDBCardText>
            <MDBCardText>In time : {parking.in_time}</MDBCardText>
            <MDBCardText>Out time: {parking.out_time}</MDBCardText>
            <button
              className={className}
              href="#"
              onClick={() =>
                handleDeleteOfBooking(routeUrl, parking.booking_id)
              }
            >
              {btnText}
            </button>
          </MDBCardBody>
        </MDBCard>
      ) : (
        <MDBCard>
          <MDBCardImage
            src={images(`./${parking.images}`)}
            position="top"
            alt="..."
          />

          <MDBCardBody>
            <MDBCardTitle>{parking.parkingspace_name}</MDBCardTitle>
            <MDBCardText>{parking.parkingspace_address}</MDBCardText>
            <button
              className={className}
              href="#"
              onClick={() => handleBookButtonClick(routeUrl, parking.images)}
            >
              {btnText}
            </button>
          </MDBCardBody>
        </MDBCard>
      )}
    </div>
  );
}

export default memo(CardBootstrap);
