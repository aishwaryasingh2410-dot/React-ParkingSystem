
import React, { useState } from "react";
import DashboardHeader from "../../components/DashboardHeader/DashboardHeader";
import axios from "axios";
import { useHistory } from "react-router-dom";


function AddOwner() {

  const history = useHistory();

  const [formData, setFormData] = useState({
    booking_id: "",
    vendor_name: "",
    vendor_phone_no: "",
    vendor_revenue: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  axios
    .post("http://localhost:8080/addvendor", formData)
    .then((response) => {
      console.log(response.data);
      history.push("/admin-owners");
    })
    .catch((error) => {
      console.log(error);
    });

};
  return(
  <>
  
  <div className="dashboard-content">
      <DashboardHeader/>
      <div className="dashboard-content-container">
        <div className="dashboard-content-header">
          <h2>Add Owner</h2>
        </div>
        <form onSubmit={handleSubmit}>

        <div>
  Booking ID  :  
  <input type="number" 
  name="booking_id" 
  value={formData.booking_id} 
  onChange={handleChange} />
  </div><br/>
        <div>
 Owner Name  :   

  <input type="text" 
  name="vendor_name" 
  value={formData.vendor_name}
   onChange={handleChange} />
   </div><br/>
   <div>
  Phone No  : 

  <input type="text" 
  name="vendor_phone_no" 
  value={formData.vendor_phone_no} 
  onChange={handleChange} />
  </div><br/>
 
   <div>
  Revenue :  
  <input type="number" 
  name="vendor_revenue" 
  value={formData.vendor_revenue} 
  onChange={handleChange} />
  </div><br/>
  
  <button className="parkingspace-update-dashbord-header-btn"
    type="submit">Add Owner</button>
</form>
 </div>
    </div>
  </>
  );
  
  
}

export default AddOwner;
