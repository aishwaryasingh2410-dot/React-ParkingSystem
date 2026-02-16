import "./App.css";
import Controller from "./controller/controller";
import CardForm from "./components/CardForm";
import Detail from "./pages/DetailView/Detail";
import React from "react";
import SlotBooking from "./pages/SlotBooking";
import SuccessPayment from "./pages/SuccessPayment";
import MyBookings from "./pages/MyBookings";

function App() {
  return <div className="App">{<Controller />}</div>;
}

export default App;
