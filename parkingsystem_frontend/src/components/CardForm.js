import React, { useState } from "react";
import Results from "./Results";
import "./CardForm.css";
import { useHistory } from "react-router-dom";
import { useLocation } from "react-router-dom";
import axios from "axios";

function CardForm() {
  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [submittedData, setSubmittedData] = useState({});
  const history = useHistory();
  const location = useLocation();

  const dateOfBooking = location.state.dateOfBooking;
  const slot = location.state.slot;
  const inTime = location.state.inTime;
  const outTime = location.state.outTime;
  const userId = sessionStorage.getItem("userId");
  const parkingId = location.state.parkingId;
  const vendor_id = location.state.vendor_id;

  console.log("dateOfBooking" + dateOfBooking);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedData({ name, cardNumber, expiry, cvc });

    const requestBody = {
      customer_id: userId,
      vendor_id: vendor_id,
      parkingspace_id: parkingId,
      in_time: inTime,
      out_time: outTime,
      amount: 50,
      feedback: "good",
      type_of_vehicle: "Car",
      date_booked: dateOfBooking,
      slot_name: slot,
    };

    axios
      .post("http://localhost:8080/addbooking", requestBody)
      .then((response) => {
        history.push({
          pathname: "/successful",
          state: {
            slot_name: slot,
            in_time: inTime,
            out_time: outTime,
            date_booked: dateOfBooking,
          },
        });
      })
      .catch((error) => {
        console.log(error);
      });
  }

  return (
    <form className="card-form">
      <h2 className="text-center">Payment</h2>
      <div className="form-group mt-4">
        <input
          type="text"
          className="form-control mt-3"
          placeholder="Cardholder Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          className="form-control mt-3"
          placeholder="Card Number"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          required
        />
        <div className="expiry-and-cvc-container mt-3">
          <input
            type="text"
            className="form-control expiration-date-field"
            placeholder="MM/YY"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            required
          />
          <input
            type="text"
            className="form-control cvc-field ml-3"
            placeholder="CVC"
            value={cvc}
            onChange={(e) => setCvc(e.target.value)}
            required
          />
        </div>
      </div>
      <button
        type="submit"
        className="cardForm-update-dashbord-header-btn"
        onClick={handleSubmit}
      >
        Submit
      </button>
      <hr />
      <Results data={submittedData} />
    </form>
  );
}

export default CardForm;
