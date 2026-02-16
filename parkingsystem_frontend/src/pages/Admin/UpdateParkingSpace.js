

import React, { useState, useEffect } from "react";
import { useHistory, useLocation, useParams } from "react-router-dom";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader";
import "../Admin/Parkingspace.css";


import axios from "axios";

function UpdateParkingSpace() {
  const history = useHistory();

  const location = useLocation();
  const { parkingspace } = location.state ?? {};
  const parkingspaceId = parkingspace?.parkingspace_id ?? '';

  const [parkingspaceName, setParkingspaceName] = useState(parkingspace.parkingspace_name);
const [typeOfVehicle, setTypeOfVehicle] = useState(parkingspace.type_of_vehicle);
const [noOfSlots, setNoOfSlots] = useState(parkingspace.no_of_slots);
const [parkingspaceAddress, setParkingspaceAddress] = useState(parkingspace.parkingspace_address);
const [pincode, setPincode] = useState(parkingspace.pincode);

const handleSubmit = (e) => {
  e.preventDefault();
  axios

    .post(`http://localhost:8080/updateParkingSpace/${parkingspaceId}`, {
      parkingspace_name: parkingspaceName,
      type_of_vehicle: typeOfVehicle,
      no_of_slots: noOfSlots,
      parkingspace_address: parkingspaceAddress,
      pincode: pincode,
    })
    .then((response) => {
      console.log(response.data);
      // navigate back to ParkingSpace.js page
      history.push("/admin-parkingspace");
    })
    .catch((error) => {
      console.error(error);
    });
};
  return (
    <div className="dashboard-content">
      <DashboardHeader/>
      <div className="dashboard-content-container">
        <div className="dashboard-content-header">
          <h2>Update ParkingSpace</h2>
        </div>
       <form onSubmit={handleSubmit}>
        <div>
         Name:
          <input
            type="text"
            id="parkingspace_name"
            name="parkingspace_name"
            value={parkingspaceName}
            onChange={(e) => setParkingspaceName(e.target.value)}
          />
        </div>
        <br/>

        <div>
         Vehicle:
          <input
            type="text"
            id="type_of_vehicle"
            name="type_of_vehicle"
            value={typeOfVehicle}
            onChange={(e) => setTypeOfVehicle(e.target.value)}
          />
        </div>
        <br/>
        <div>
          No of Slots: 
          <input
            type="number"            id="no_of_slots"

            name="no_of_slots"
            value={noOfSlots}
            onChange={(e) => setNoOfSlots(e.target.value)}
          />
        </div>        <br/>

        <div>
         Address:  
          <input
            type="text"
            id="parkingspace_address"
            name="parkingspace_address"
            value={parkingspaceAddress}
            onChange={(e) => setParkingspaceAddress(e.target.value)}
          />
        </div> <br/>

        <div>
         Pincode:
          <input
            type="number"
            id="pincode"
            name="pincode"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
          />
        </div>        <br/>

        <button className="parkingspace-update-dashbord-header-btn" type="submit">Save</button>
      </form>
      </div>
    </div>
  );
}

export default UpdateParkingSpace;
