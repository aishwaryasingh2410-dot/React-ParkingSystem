import React from "react";
import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
  MDBBtn,
} from "mdb-react-ui-kit";
import "../pages/Styles.css";
import { useHistory } from "react-router-dom";
import payment from "../assets/payment.jpg";
import { useLocation } from "react-router-dom";

function SuccessPayment() {
  const history = useHistory();
  const handleBookButtonClick = () => {
    history.push("/home");
  };

  const location = useLocation();
  const slotname = location.state.slot_name;
  const inTime = location.state.in_time;
  const outTime = location.state.out_time;
  const dateBooked = location.state.date_booked;

  return (
    <div className="successful-payment-card-top-space">
      <div className="successful-payment-card-wrapper">
        <MDBCard className="successful-payment-card">
          <MDBCardImage src={payment} position="top" alt="..." />
          <MDBCardBody>
            <MDBCardTitle>Payment Successfull</MDBCardTitle>
            <MDBCardText> Rs 50 </MDBCardText>
            <MDBCardText> Slot: {slotname} </MDBCardText>
            <MDBCardText> In Time: {inTime} </MDBCardText>
            <MDBCardText> Out Time: {outTime}</MDBCardText>
            <MDBCardText> Date Booked: {dateBooked}</MDBCardText>
            <div className="center-button">
              <button
                className="success-payment-update-dashbord-header-btn"
                onClick={handleBookButtonClick}
              >
                Go Back To Home
              </button>
            </div>
          </MDBCardBody>
        </MDBCard>
      </div>
    </div>
  );
}

export default SuccessPayment;
