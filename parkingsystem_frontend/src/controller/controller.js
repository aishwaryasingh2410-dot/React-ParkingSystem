import React from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ForgetPasswordPage from "../pages/ForgetPasswordPage";
import HomePage from "../pages/HomePage";
import DetailPage from "../pages/DetailView/Detail";
import SideBar from "../components/Sidebar/SideBar";
import sidebar_menu from "../constants/sidebar-menu";
import CardForm from "../components/CardForm";
import SlotBooking from "../pages/SlotBooking";
import SuccessPayment from "../pages/SuccessPayment";
import MyBookings from "../pages/MyBookings";
import "../App.css";
import Customers from "../pages/Admin/Customers";
import Owners from "../pages/Admin/Owners";
import UpdateOwners from "../pages/Admin/UpdateOwners";
import ParkingSpace from "../pages/Admin/ParkingSpace";
import UpdateParkingSpace from "../pages/Admin/UpdateParkingSpace";
import Revenue from "../pages/Admin/Revenue";
import Feedbacks from "../pages/Admin/Feedbacks";
import Booking from "../pages/Admin/Bookings";
// import { height } from "@mui/system";
import "../App.css";
import Bookings from "../pages/Admin/Bookings";
import AddParkingSpace from "../pages/Admin/AddParkingSpace";
import AddOwner from "../pages/Admin/AddOwner";
import Profile from "../pages/profile";
import AdminLogin from "../pages/AdminLogin";
function controller() {
  return (
    <>
      <div style={{ position: "relative", minHeight: "100px" }}>
        <div>
          {/* <SideBar className="dashboard-container" menu={sidebar_menu} /> */}
          <BrowserRouter>
            <Switch>
              <Route exact path="/" component={LandingPage} />
              <Route exact path="/detail" component={DetailPage} />
              <Route path="/login" component={LoginPage} />
              <Route path="/register" component={RegisterPage} />
              <Route path="/forget-password" component={ForgetPasswordPage} />
              <Route path="/home" component={HomePage} />
              <Route exact path="/payment" component={CardForm} />
              <Route exact path="/slot-booking" component={SlotBooking} />
              <Route exact path="/successful" component={SuccessPayment} />
              <Route exact path="/mybookings" component={MyBookings} />
              <Route exact path="/profile" component={Profile} />
              <Route exact path="/admin-login" component={AdminLogin} />

              {/* Admin paths */}
              <div className="dashboard-container">
                <SideBar menu={sidebar_menu} />

                <div className="dashboard-body">
                  <Route exact path="/admin-dashboard" element={<div></div>} />
                  <Route exact path="/admin-customers" component={Customers} />
                  <Route exact path="/admin-bookings" component={Bookings} />
                  <Route exact path="/admin-feedbacks" component={Feedbacks} />
                  <Route exact path="/admin-owners" component={Owners} />
                  <Route exact path="/update-owner" component={UpdateOwners} />
                  <Route exact path="/admin-revenue" component={Revenue} />
                  <Route
                    exact
                    path="/admin-parkingspace"
                    component={ParkingSpace}
                  />
                  <Route
                    exact
                    path="/update-parkingspace"
                    component={UpdateParkingSpace}
                  />
                  <Route
                    exact
                    path="/add-parkingspace"
                    component={AddParkingSpace}
                  />
                  <Route exact path="/add-owner" component={AddOwner} />

                  <Route path="*" element={<div></div>} />
                </div>
              </div>
            </Switch>
          </BrowserRouter>
        </div>
        {/* <Footer /> */}
      </div>
    </>
  );
}

// const Footer = () => {
//   return (
//     <p className="text-center" style={FooterStyle}>
//       Designed & coded by{" "}
//       <a
//       // href="https://izemspot.netlify.com"
//       // target="_blank"
//       // rel="noopener noreferrer"
//       >
//         Chinmay
//       </a>
//     </p>
//   );
// };

// const FooterStyle = {
//   background: "#222",
//   fontSize: ".8rem",
//   color: "#fff",
//   position: "absolute",
//   bottom: 0,
//   padding: "1rem",
//   margin: 0,
//   width: "100%",
//   opacity: ".5",
// };

export default controller;
