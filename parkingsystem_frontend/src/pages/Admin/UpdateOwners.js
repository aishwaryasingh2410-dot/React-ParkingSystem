
import React, { useState, useEffect } from "react";
import { useHistory, useLocation, useParams } from "react-router-dom";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader";
import "../Admin/Owners.css";
import axios from "axios";

function UpdateOwners() {
  const history = useHistory();
  const location = useLocation();
  const { vendor } = location.state ?? {};
  const vednorId = vendor?.vendor_id ?? '';

  const [vendorName , setVendorName] = useState(vendor.vendor_name)
  const [vendorPhoneNo , setVendorPhoneNo] = useState(vendor.vendor_phone_no)
  const [vendorRevenue , setVendorRevenue] = useState(vendor.vendor_revenue)

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
  
      .post(`http://localhost:8080/updatevendor/${vednorId}`, {
        vendor_name : vendorName,
        vendor_phone_no :vendorPhoneNo,
      vendor_revenue :vendorRevenue,
      })
      .then((response) => {
        console.log(response.data);
        // navigate back to Owners.js page
        history.push("/admin-owners");
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return(
  <div className="dashboard-content">
      <DashboardHeader/>
      <div className="dashboard-content-container">
        <div className="dashboard-content-header">
          <h2>Update Owners</h2>
        </div>
       <form onSubmit={handleSubmit}>
        <div>
         Name:
          <input
            type="text"
            id="vendor_name"
            name="vendor_name"
            value={vendorName}
            onChange={(e) => setVendorName(e.target.value)}
          />
        </div>
        <br/>
        <div>
         Phone No:
          <input
            type="text"
            id="vendor_phone_no"
            name="vendor_phone_no"
            value={vendorPhoneNo}
            onChange={(e) => setVendorPhoneNo(e.target.value)}
          />
        </div>
        <br/>
        <div>
         Revenue : 
          <input
            type="number"            id="vendor_revenue"
            name="vendor_revenue"
            value={vendorRevenue}
            onChange={(e) => setVendorRevenue(e.target.value)}
          />
        </div><br/>
        <button className="parkingspace-update-dashbord-header-btn" type="submit">Save</button>
      </form>
      </div>
    </div>
  );
  
  
}

export default UpdateOwners;
