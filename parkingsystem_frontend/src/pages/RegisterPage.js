import React, { useState } from "react";
import axios from "axios";
import { Link, useHistory } from "react-router-dom";

import "../App.css";

export default function SignUpPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [idProof, setIdProof] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [vehicleNo, setVehicleNo] = useState("");
  const [pincode, setPincode] = useState("");

  const history = useHistory();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const userData = {
      customer_name: username,
      email: email,
      password: password,
      phone_no: phoneNo,
      id_proof: idProof,
      address: address,
      city: city,
      vehicle_no: vehicleNo,
      pincode: pincode,
    };
    try {
      const response = await axios.post(
        "http://localhost:8080/addCustomer",
        userData
      );
      console.log(response.data);
      history.push("/login");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ position: "relative", minHeight: "100px" }}>
      <div className="text-center m-5-auto">
        <h2>Join us</h2>
        <h5>Create your personal account</h5>
        <form onSubmit={handleSubmit}>
          <p>
            <label>Username</label>
            <br />
            <input
              type="text"
              name="first_name"
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </p>
          <p>
            <label>Phone no</label>
            <br />
            <input
              type="text"
              name="Id Proof"
              required
              value={phoneNo}
              onChange={(event) => setPhoneNo(event.target.value)}
            />
          </p>
          <p>
            <label>Vehicle No</label>
            <br />
            <input
              type="text"
              name="first_name"
              required
              value={vehicleNo}
              onChange={(event) => setVehicleNo(event.target.value)}
            />
          </p>
          <p>
            <label>Address</label>
            <br />
            <input
              type="text"
              name="first_name"
              required
              value={address}
              onChange={(event) => setAddress(event.target.value)}
            />
          </p>
          <p>
            <label>City</label>
            <br />
            <input
              type="text"
              name="first_name"
              required
              value={city}
              onChange={(event) => setCity(event.target.value)}
            />
          </p>
          <p>
            <label>Pincode</label>
            <br />
            <input
              type="text"
              name="first_name"
              required
              value={pincode}
              onChange={(event) => setPincode(event.target.value)}
            />
          </p>
          <p>
            <label>Email address</label>
            <br />
            <input
              type="email"
              name="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </p>
          <p>
            <label>Password</label>
            <br />
            <input
              type="password"
              name="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </p>
          <p>
            <input type="checkbox" name="checkbox" id="checkbox" required />{" "}
            <span>
              I agree all statements in{" "}
              <a
                href="https://google.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                terms of service
              </a>
            </span>
            .
          </p>
          <p>
            <button id="sub_btn" type="submit">
              Register
            </button>
          </p>
        </form>
        <footer>
          <p>
            <Link to="/">Back to Homepage</Link>.
          </p>
        </footer>
      </div>
      <div style={{ width: "200px", height: "200px" }}></div>
    </div>
  );
}
